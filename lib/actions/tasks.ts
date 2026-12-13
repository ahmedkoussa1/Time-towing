'use server';

import { db } from '@/lib/db';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { auditLog } from './audit';

const statusSchema = z.object({
  id: z.string().min(1),
  status: z.enum(['OPEN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']),
});

export async function updateTaskStatus(formData: FormData) {
  const parsed = statusSchema.safeParse({
    id: formData.get('id'),
    status: formData.get('status'),
  });
  if (!parsed.success) return { error: 'حالة غير صحيحة' };

  const task = await db.task.findUnique({ where: { id: parsed.data.id } });
  if (!task) return { error: 'المهمة غير موجودة' };

  const data: any = { status: parsed.data.status };
  if (parsed.data.status === 'COMPLETED') data.completedAt = new Date();
  if (parsed.data.status === 'OPEN') data.completedAt = null;

  await db.task.update({ where: { id: parsed.data.id }, data });
  await auditLog({
    action: 'UPDATE_TASK',
    entity: 'Task',
    entityId: parsed.data.id,
    details: `تعديل حالة المهمة #${parsed.data.id.slice(-6)} إلى ${parsed.data.status}`,
  });
  redirect('/admin/tasks');
}

const createSchema = z.object({
  title: z.string().min(2, 'العنوان مطلوب'),
  description: z.string().optional(),
  employeeId: z.string().min(1, 'اختر موظفاً'),
  quoteId: z.string().optional(),
  status: z.enum(['OPEN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']).default('OPEN'),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).default('MEDIUM'),
  dueDate: z.string().optional(),
});

export async function createTask(formData: FormData) {
  const raw = Object.fromEntries(formData.entries());
  const parsed = createSchema.safeParse(raw);
  if (!parsed.success) return { error: 'بيانات المهمة غير صحيحة' };
  const data = parsed.data;

  await db.task.create({
    data: {
      title: data.title,
      description: data.description || null,
      employeeId: data.employeeId,
      quoteId: data.quoteId || null,
      status: data.status,
      priority: data.priority,
      dueDate: data.dueDate ? new Date(data.dueDate) : null,
    },
  });
  redirect('/admin/tasks');
}

export async function deleteTask(formData: FormData) {
  const id = formData.get('id') as string;
  const task = await db.task.findUnique({ where: { id } });
  if (!task) return { error: 'المهمة غير موجودة' };
  await db.task.delete({ where: { id } });
  await auditLog({ action: 'DELETE_TASK', entity: 'Task', entityId: id, details: `حذف المهمة "${task.title}"` });
  redirect('/admin/tasks');
}
