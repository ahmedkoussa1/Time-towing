import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { requireRoles } from '@/lib/api-auth';
import { logAction } from '@/lib/audit';
import { toNum } from '@/lib/serializers';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const PatchSchema = z.object({
  status: z.enum(['PENDING', 'ACCEPTED', 'REJECTED', 'COMPLETED', 'CANCELLED']).optional(),
  estimatedPrice: z.coerce.number().nonnegative().optional(),
  finalPrice: z.coerce.number().nonnegative().optional().nullable(),
  paid: z.boolean().optional(),
  notes: z.string().optional(),
  serviceId: z.string().optional(),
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

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAuth();
  if (session instanceof NextResponse) return session;

  const { id } = await params;

  const quote = await db.quote.findUnique({
    where: { id },
    include: { customer: true, service: true, user: true },
  });

  if (!quote) {
    return NextResponse.json({ error: 'Quote not found' }, { status: 404 });
  }

  if (session.role === 'CUSTOMER' && quote.userId !== session.id) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  return NextResponse.json({ quote: serializeQuote(quote) });
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAuth();
  if (session instanceof NextResponse) return session;

  const roleErr = requireRoles(session, ['EMPLOYEE', 'ADMIN']);
  if (roleErr) return roleErr;

  const { id } = await params;

  const existing = await db.quote.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: 'Quote not found' }, { status: 404 });
  }

  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const data = PatchSchema.parse(body);

  const updateData: any = {};
  if (data.status !== undefined) updateData.status = data.status;
  if (data.estimatedPrice !== undefined) updateData.estimatedPrice = data.estimatedPrice;
  if (data.finalPrice !== undefined) updateData.finalPrice = data.finalPrice;
  if (data.paid !== undefined) {
    updateData.paid = data.paid;
    updateData.paidAt = data.paid ? new Date() : null;
  }
  if (data.notes !== undefined) updateData.notes = data.notes;
  if (data.serviceId !== undefined) updateData.serviceId = data.serviceId || null;

  if (data.status !== undefined && data.status !== existing.status) {
    updateData.userId = session.id;
  }

  const quote = await db.quote.update({
    where: { id },
    data: updateData,
    include: { customer: true, service: true, user: true },
  });

  await logAction({
    userId: session.id,
    action: 'QUOTE_UPDATE',
    entity: 'Quote',
    entityId: quote.id,
    details: `Updated quote #${quote.id} ${data.status ? `status→${data.status}` : ''}`,
  });

  return NextResponse.json({ quote: serializeQuote(quote) });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAuth();
  if (session instanceof NextResponse) return session;

  const roleErr = requireRoles(session, ['ADMIN']);
  if (roleErr) return roleErr;

  const { id } = await params;

  const existing = await db.quote.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: 'Quote not found' }, { status: 404 });
  }

  await db.quote.delete({ where: { id } });

  await logAction({
    userId: session.id,
    action: 'QUOTE_DELETE',
    entity: 'Quote',
    entityId: id,
    details: `Deleted quote #${id}`,
  });

  return NextResponse.json({ success: true, message: 'Quote deleted' });
}
