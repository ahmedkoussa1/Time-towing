'use server';

import { db } from '@/lib/db';
import { signToken, setAuthCookie, clearAuthCookie } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { loginSchema } from '@/lib/validations';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { auditLog } from './audit';

export async function loginAction(formData: FormData) {
  const email = String(formData.get('email') || '');
  const password = String(formData.get('password') || '');
  const callbackUrl = String(formData.get('callbackUrl') || '/');

  const parsed = loginSchema.safeParse({ email, password });
  if (!parsed.success) {
    return { error: 'بيانات الدخول غير صحيحة' };
  }

  const user = await db.user.findUnique({ where: { email } });
  if (!user || !user.active) {
    await auditLog({ action: 'LOGIN_FAILED', entity: 'User', details: `محاولة دخول فاشلة للبريد ${email}` });
    return { error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' };
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    await auditLog({ userId: user.id, action: 'LOGIN_FAILED', entity: 'User', entityId: user.id, details: 'كلمة مرور غير صحيحة' });
    return { error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' };
  }

  const token = await signToken({
    id: user.id,
    email: user.email,
    role: user.role,
    fullName: user.fullName,
  });
  await setAuthCookie(token);

  await auditLog({ userId: user.id, action: 'LOGIN', entity: 'User', entityId: user.id, details: 'تسجيل دخول ناجح' });

  const roleUrl = user.role === 'ADMIN' ? '/admin' : '/employee';
  const url = callbackUrl && callbackUrl.startsWith('/') && callbackUrl !== '/login' ? callbackUrl : roleUrl;
  redirect(url);
}

export async function logoutAction() {
  const cookieStore = await (await import('next/headers')).cookies();
  const token = cookieStore.get('timetowing_token')?.value;
  let userId: string | undefined;
  if (token) {
    try {
      const { jwtVerify } = await import('jose');
      const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'change-this-secret-to-a-strong-random-string-32-chars-min');
      const { payload } = await jwtVerify(token, JWT_SECRET);
      userId = (payload as unknown as { id: string }).id;
    } catch { /* ignore */ }
  }
  await clearAuthCookie();
  await auditLog({ userId, action: 'LOGOUT', entity: 'User', entityId: userId, details: 'تسجيل خروج' });
  redirect('/login');
}

const profileSchema = z.object({
  fullName: z.string().min(2, 'الاسم الكامل مطلوب'),
  phone: z.string().min(1, 'الهاتف مطلوب'),
  password: z.string().min(8, 'كلمة المرور لا تقل عن 8 أحرف').optional(),
});

export async function updateProfileAction(formData: FormData) {
  const parsed = profileSchema.safeParse({
    fullName: formData.get('fullName'),
    phone: formData.get('phone'),
    password: formData.get('password') || undefined,
  });
  if (!parsed.success) return { error: 'بيانات غير صحيحة' };

  const cookieStore = await (await import('next/headers')).cookies();
  const token = cookieStore.get('timetowing_token')?.value;
  if (!token) return { error: 'غير مصرح به' };

  let userId: string | null = null;
  try {
    const { jwtVerify } = await import('jose');
    const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'change-this-secret-to-a-strong-random-string-32-chars-min');
    const { payload } = await jwtVerify(token, JWT_SECRET);
    userId = (payload as unknown as { id: string }).id;
  } catch {
    return { error: 'جلسة غير صالحة' };
  }

  const data = parsed.data;
  await db.user.update({
    where: { id: userId! },
    data: {
      fullName: data.fullName,
      phone: data.phone,
      ...(data.password ? { password: await bcrypt.hash(data.password, 10) } : {}),
    },
  });
  await auditLog({ userId, action: 'UPDATE_PROFILE', entity: 'User', entityId: userId, details: 'تعديل الملف الشخصي' });
}
