'use server';

import { db } from '@/lib/db';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { auditLog } from './audit';

const statusSchema = z.object({
  id: z.string().min(1, 'معرف الطلب مطلوب'),
  status: z.enum(['PENDING', 'ACCEPTED', 'REJECTED', 'COMPLETED', 'CANCELLED']),
});

export async function updateQuoteStatus(formData: FormData) {
  const parsed = statusSchema.safeParse({
    id: formData.get('id'),
    status: formData.get('status'),
  });
  if (!parsed.success) return { error: 'حالة غير صحيحة' };

  const quote = await db.quote.findUnique({ where: { id: parsed.data.id } });
  if (!quote) return { error: 'الطلب غير موجود' };

  await db.quote.update({ where: { id: parsed.data.id }, data: { status: parsed.data.status } });
  await auditLog({
    action: 'UPDATE_QUOTE',
    entity: 'Quote',
    entityId: parsed.data.id,
    details: `تعديل حالة الطلب #${parsed.data.id.slice(-6)} إلى ${parsed.data.status}`,
  });
  redirect('/admin/quotes');
}

const createSchema = z.object({
  customerId: z.string().min(1),
  serviceId: z.string().optional(),
  vehicleYear: z.string().optional(),
  vehicleMake: z.string().min(1, 'الماركة مطلوبة'),
  vehicleModel: z.string().min(1, 'الموديل مطلوب'),
  vehicleVin: z.string().optional(),
  pickupAddress: z.string().min(5, 'العنوان مطلوب'),
  city: z.string().default('Chicago'),
  state: z.string().default('IL'),
  zipCode: z.string().optional(),
  estimatedPrice: z.string().optional(),
  notes: z.string().optional(),
});

export async function createQuote(formData: FormData) {
  const raw = Object.fromEntries(formData.entries());
  const parsed = createSchema.safeParse(raw);
  if (!parsed.success) return { error: 'بيانات الطلب غير صحيحة' };

  const data = parsed.data;
  await db.quote.create({
    data: {
      customerId: data.customerId,
      serviceId: data.serviceId || null,
      vehicleYear: data.vehicleYear ? Number(data.vehicleYear) : null,
      vehicleMake: data.vehicleMake,
      vehicleModel: data.vehicleModel,
      vehicleVin: data.vehicleVin || null,
      pickupAddress: data.pickupAddress,
      city: data.city,
      state: data.state,
      zipCode: data.zipCode || null,
      estimatedPrice: data.estimatedPrice ? Number(data.estimatedPrice) : 0,
      notes: data.notes || null,
      status: 'PENDING',
    },
  });
  redirect('/admin/quotes');
}

export async function deleteQuote(formData: FormData) {
  const id = formData.get('id') as string;
  const quote = await db.quote.findUnique({ where: { id } });
  if (!quote) return { error: 'الطلب غير موجود' };
  await db.quote.delete({ where: { id } });
  await auditLog({ action: 'DELETE_QUOTE', entity: 'Quote', entityId: id, details: `حذف طلب عرض #${id.slice(-6)}` });
  redirect('/admin/quotes');
}
