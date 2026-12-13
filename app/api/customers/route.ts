import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { requireRoles } from '@/lib/api-auth';
import { logAction } from '@/lib/audit';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const QuerySchema = z.object({
  search: z.string().optional(),
  city: z.string().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

const CustomerSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone: z.string().min(1, 'Phone is required'),
  email: z.string().email().optional().or(z.literal('')),
  address: z.string().optional(),
  city: z.string().default('Chicago'),
  state: z.string().default('IL'),
  zipCode: z.string().optional(),
});

function serializeCustomer(c: any) {
  return {
    id: c.id,
    name: c.name,
    phone: c.phone,
    email: c.email,
    address: c.address,
    city: c.city,
    state: c.state,
    zipCode: c.zipCode,
    createdAt: c.createdAt,
    updatedAt: c.updatedAt,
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

  const roleErr = requireRoles(session, ['ADMIN', 'EMPLOYEE']);
  if (roleErr) return roleErr;

  const { searchParams } = new URL(req.url);
  const parsed = QuerySchema.parse(Object.fromEntries(searchParams));

  const where: any = {};
  if (parsed.search) {
    where.OR = [
      { name: { contains: parsed.search } },
      { phone: { contains: parsed.search } },
      { email: { contains: parsed.search } },
      { city: { contains: parsed.search } },
    ];
  }
  if (parsed.city) where.city = parsed.city;

  const [customers, total] = await Promise.all([
    db.customer.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (parsed.page - 1) * parsed.limit,
      take: parsed.limit,
    }),
    db.customer.count({ where }),
  ]);

  return NextResponse.json({
    customers: customers.map(serializeCustomer),
    pagination: {
      page: parsed.page,
      limit: parsed.limit,
      total,
      pages: Math.ceil(total / parsed.limit),
    },
  });
}

export async function POST(req: Request) {
  const session = await requireAuth();
  if (session instanceof NextResponse) return session;

  const roleErr = requireRoles(session, ['ADMIN', 'EMPLOYEE']);
  if (roleErr) return roleErr;

  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const data = CustomerSchema.parse(body);

  const existing = await db.customer.findFirst({ where: { phone: data.phone } });
  if (existing) {
    return NextResponse.json({ error: 'Customer with this phone already exists' }, { status: 409 });
  }

  const customer = await db.customer.create({
    data: {
      name: data.name,
      phone: data.phone,
      email: data.email || undefined,
      address: data.address || undefined,
      city: data.city,
      state: data.state,
      zipCode: data.zipCode || undefined,
    },
  });

  await logAction({
    userId: session.id,
    action: 'CUSTOMER_CREATE',
    entity: 'Customer',
    entityId: customer.id,
    details: `Added customer ${customer.name} (${customer.phone})`,
  });

  return NextResponse.json({ customer: serializeCustomer(customer) }, { status: 201 });
}
