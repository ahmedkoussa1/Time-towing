'use server';

import { db } from '@/lib/db';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { auditLog } from './audit';

const userSchema = z.object({
  id: z.string().optional(),
  email: z.string().email('بريد إلكتروني غير صحيح'),
  fullName: z.string().min(2, 'الاسم الكامل مطلوب'),
  phone: z.string().min(1, 'الهاتف مطلوب'),
  role: z.enum(['ADMIN', 'EMPLOYEE']),
  password: z.string().min(8, 'كلمة المرور لا تقل عن 8 أحرف').optional(),
  active: z.boolean().default(true),
});

export async function upsertEmployee(formData: FormData) {
  const raw = Object.fromEntries(formData.entries());
  const parsed = userSchema.safeParse(raw);
  if (!parsed.success) return { error: 'بيانات الموظف غير صحيحة' };
  const data = parsed.data;

  if (data.id) {
    const existing = await db.user.findUnique({ where: { id: data.id } });
    if (!existing || existing.role === 'CUSTOMER') return { error: 'المستخدم غير موجود أو ليس موظفاً/أدمناً' };
    await db.user.update({
      where: { id: data.id },
      data: {
        email: data.email,
        fullName: data.fullName,
        phone: data.phone,
        role: data.role,
        active: data.active,
        ...(data.password ? { password: await bcrypt.hash(data.password, 10) } : {}),
      },
    });
    await auditLog({ action: 'UPDATE_EMPLOYEE', entity: 'User', entityId: data.id, details: `تعديل موظف ${data.fullName}` });
  } else {
    const exists = await db.user.findUnique({ where: { email: data.email } });
    if (exists) return { error: 'البريد الإلكتروني مستخدم مسبقاً' };
    const passwordHash = await bcrypt.hash(data.password ?? '', 10);
    const user = await db.user.create({
      data: {
        email: data.email,
        password: passwordHash,
        fullName: data.fullName,
        phone: data.phone,
        role: data.role,
        active: data.active,
      },
    });
    await auditLog({ action: 'CREATE_EMPLOYEE', entity: 'User', entityId: user.id, details: `إضافة موظف ${data.fullName}` });
  }
  redirect('/admin/employees');
}

export async function toggleEmployee(formData: FormData) {
  const id = formData.get('id') as string;
  const user = await db.user.findUnique({ where: { id } });
  if (!user || user.role === 'CUSTOMER') return { error: 'الموظف غير موجود' };
  await db.user.update({ where: { id }, data: { active: !user.active } });
  await auditLog({
    action: 'TOGGLE_EMPLOYEE',
    entity: 'User',
    entityId: id,
    details: `تعديل حالة الموظف ${user.fullName} إلى ${!user.active ? 'نشط' : 'معطل'}`,
  });
  redirect('/admin/employees');
}

export async function deleteEmployee(formData: FormData) {
  const id = formData.get('id') as string;
  const user = await db.user.findUnique({ where: { id } });
  if (!user || user.role === 'CUSTOMER' || user.role === 'ADMIN') return { error: 'لا يمكن حذف هذا الحساب' };
  await db.user.delete({ where: { id } });
  await auditLog({ action: 'DELETE_EMPLOYEE', entity: 'User', entityId: id, details: `حذف موظف ${user.fullName}` });
  redirect('/admin/employees');
}
