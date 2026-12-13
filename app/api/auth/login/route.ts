import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { db } from '@/lib/db';
import { signToken, setAuthCookie, clearAuthCookie } from '@/lib/auth';
import { loginSchema } from '@/lib/validations';
import bcrypt from 'bcryptjs';
import { logAction } from '@/lib/audit';
import { sendEmail } from '@/lib/email';
import { sendSMS } from '@/lib/sms';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const data = loginSchema.parse(body);

  const user = await db.user.findUnique({ where: { email: data.email } });
  if (!user || !user.active) {
    return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
  }

  const valid = await bcrypt.compare(data.password, user.password);
  if (!valid) {
    return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
  }

  const token = await signToken({
    id: user.id,
    email: user.email,
    role: user.role,
    fullName: user.fullName,
  });

  await db.session.create({
    data: {
      userId: user.id,
      token,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });

  await setAuthCookie(token);

  await logAction({
    userId: user.id,
    action: 'LOGIN',
    entity: 'User',
    entityId: user.id,
    details: `User ${user.email} logged in`,
  });

  // Notify admins via email/SMS (best effort, never blocks login)
  const admins = await db.user.findMany({ where: { role: 'ADMIN', active: true } });
  for (const admin of admins) {
    await sendEmail({
      to: admin.email,
      subject: 'تسجيل دخول جديد - Time Towing',
      text: `تم تسجيل دخول المستخدم ${user.fullName} (${user.email}) بدور ${user.role}.`,
    });
  }
  for (const admin of admins) {
    await sendSMS({
      to: admin.phone || '',
      body: `تسجيل دخول جديد: ${user.fullName} (${user.email})`,
    });
  }

  return NextResponse.json({
    success: true,
    token,
    user: {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      phone: user.phone,
      role: user.role,
    },
  });
}
