import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { requireRoles } from '@/lib/api-auth';
import { logAction } from '@/lib/audit';
import { quoteRequestSchema } from '@/lib/validations';
import { toNum } from '@/lib/serializers';
import { sendEmail } from '@/lib/email';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const QuerySchema = z.object({
  status: z.string().optional(),
  customerId: z.string().optional(),
  serviceId: z.string().optional(),
  userId: z.string().optional(),
  city: z.string().optional(),
  search: z.string().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

function serializeQuote(q: any) {
  return {
    id: q.id,
    customerId: q.customerId,
    serviceId: q.serviceId,
    userId: q.userId,
    vehicleYear: q.vehicleYear,
    vehicleMake: q.vehicleMake,
    vehicleModel: q.vehicleModel,
    vehicleVin: q.vehicleVin,
    pickupAddress: q.pickupAddress,
    city: q.city,
    state: q.state,
    zipCode: q.zipCode,
    status: q.status,
    estimatedPrice: toNum(q.estimatedPrice),
    finalPrice: q.finalPrice === null || q.finalPrice === undefined ? null : toNum(q.finalPrice),
    paid: q.paid,
    paidAt: q.paidAt,
    notes: q.notes,
    createdAt: q.createdAt,
    updatedAt: q.updatedAt,
    customer: q.customer
      ? { id: q.customer.id, name: q.customer.name, phone: q.customer.phone, email: q.customer.email }
      : null,
    service: q.service
      ? { id: q.service.id, name: q.service.name, price: toNum(q.service.price) }
      : null,
    user: q.user
      ? { id: q.user.id, email: q.user.email, fullName: q.user.fullName, role: q.user.role }
      : null,
  };
}

async function requireAuth() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized: please log in' }, { status: 401 });
  }
  return session;
}

export async function GET(req: Request) {
  const session = await requireAuth();
  if (session instanceof NextResponse) return session;

  const { searchParams } = new URL(req.url);
  const parsed = QuerySchema.parse(Object.fromEntries(searchParams));

  const where: any = {};
  if (session.role === 'CUSTOMER') {
    where.userId = session.id;
  }
  if (parsed.status) where.status = parsed.status;
  if (parsed.customerId) where.customerId = parsed.customerId;
  if (parsed.serviceId) where.serviceId = parsed.serviceId;
  if (parsed.city) where.city = parsed.city;
  if (parsed.userId && (session.role === 'ADMIN' || session.role === 'EMPLOYEE')) {
    where.userId = parsed.userId;
  }
  if (parsed.search) {
    where.OR = [
      { pickupAddress: { contains: parsed.search } },
      { city: { contains: parsed.search } },
      { customer: { name: { contains: parsed.search } } },
      { customer: { phone: { contains: parsed.search } } },
    ];
  }

  const [quotes, total] = await Promise.all([
    db.quote.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (parsed.page - 1) * parsed.limit,
      take: parsed.limit,
      include: { customer: true, service: true, user: true },
    }),
    db.quote.count({ where }),
  ]);

  return NextResponse.json({
    quotes: quotes.map(serializeQuote),
    pagination: {
      page: parsed.page,
      limit: parsed.limit,
      total,
      pages: Math.ceil(total / parsed.limit),
    },
  });
}

export async function POST(req: Request) {
  // الجلسة اختيارية: يمكن للزائر طلب عرض سعر بدون تسجيل الدخول
  let session: { id: string } | null = null
  try {
    const s = await getSession()
    session = s ?? null
  } catch {
    session = null
  }

  let body: any
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const data = quoteRequestSchema.parse(body)

  let customer = await db.customer.findFirst({ where: { phone: data.customerPhone } })
  if (!customer) {
    customer = await db.customer.create({
      data: {
        name: data.customerName,
        phone: data.customerPhone,
        email: data.customerEmail || undefined,
        address: data.pickupAddress,
        city: data.city,
        state: data.state,
        zipCode: data.zipCode,
      },
    })
  } else {
    customer = await db.customer.update({
      where: { id: customer.id },
      data: {
        name: data.customerName,
        email: data.customerEmail || undefined,
        address: data.pickupAddress,
        city: data.city,
        state: data.state,
        zipCode: data.zipCode,
      },
    })
  }

  let estimatedPrice = 0
  if (data.serviceId) {
    const service = await db.service.findUnique({ where: { id: data.serviceId } })
    if (service) estimatedPrice = toNum(service.price) ?? 0
  }

  const quote = await db.quote.create({
    data: {
      customerId: customer.id,
      serviceId: data.serviceId || undefined,
      userId: session?.id ?? undefined,
      vehicleYear: data.vehicleYear ? parseInt(data.vehicleYear, 10) : null,
      vehicleMake: data.vehicleMake,
      vehicleModel: data.vehicleModel,
      vehicleVin: data.vehicleVin || undefined,
      pickupAddress: data.pickupAddress,
      city: data.city,
      state: data.state,
      zipCode: data.zipCode,
      status: 'PENDING',
      estimatedPrice,
      notes: data.notes || undefined,
    },
    include: { customer: true, service: true, user: true },
  })

  await logAction({
    userId: session?.id ?? undefined,
    action: 'QUOTE_CREATE',
    entity: 'Quote',
    entityId: quote.id,
    details: `Created quote for customer ${customer.name} (${customer.phone})`,
  })

  // Notify admins (best effort, English subject for consistency)
  const admins = await db.user.findMany({ where: { role: 'ADMIN', active: true } })
  for (const admin of admins) {
    await sendEmail({
      to: admin.email,
      subject: 'New quote request - Time Towing',
      text: `A new quote request was submitted by ${customer.name} (${customer.phone}).`,
    })
  }

  return NextResponse.json({ quote: serializeQuote(quote) }, { status: 201 })
}
