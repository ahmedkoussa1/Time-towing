import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { requireRoles } from '@/lib/api-auth';
import { logAction } from '@/lib/audit';
import { contactSchema } from '@/lib/validations';
import { sendEmail } from '@/lib/email';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const QuerySchema = z.object({
  status: z.string().optional(),
  search: z.string().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

function serializeMessage(m: any) {
  return {
    id: m.id,
    name: m.name,
    phone: m.phone,
    email: m.email,
    message: m.message,
    city: m.city,
    status: m.status,
    createdAt: m.createdAt,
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
  if (parsed.status) where.status = parsed.status;
  if (parsed.search) {
    where.OR = [
      { name: { contains: parsed.search } },
      { phone: { contains: parsed.search } },
      { email: { contains: parsed.search } },
      { message: { contains: parsed.search } },
    ];
  }

  const [messages, total] = await Promise.all([
    db.contactMessage.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (parsed.page - 1) * parsed.limit,
      take: parsed.limit,
    }),
    db.contactMessage.count({ where }),
  ]);

  return NextResponse.json({
    messages: messages.map(serializeMessage),
    pagination: {
      page: parsed.page,
      limit: parsed.limit,
      total,
      pages: Math.ceil(total / parsed.limit),
    },
  });
}

export async function POST(req: Request) {
  // الجلسة اختيارية: يمكن للزائر إرسال رسالة اتصال بدون تسجيل الدخول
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

  const data = contactSchema.parse(body)

  const message = await db.contactMessage.create({
    data: {
      name: data.name,
      phone: data.phone,
      email: data.email || undefined,
      message: data.message,
      city: data.city,
      status: 'NEW',
    },
  })

  await logAction({
    userId: session?.id ?? undefined,
    action: 'MESSAGE_CREATE',
    entity: 'ContactMessage',
    entityId: message.id,
    details: `New contact message from ${message.name} (${message.phone})`,
  })

  // Notify admins (best effort)
  const admins = await db.user.findMany({ where: { role: 'ADMIN', active: true } })
  for (const admin of admins) {
    await sendEmail({
      to: admin.email,
      subject: 'New contact message - Time Towing',
      text: `New contact message from ${message.name} (${message.phone}): ${message.message}`,
    })
  }

  return NextResponse.json({ message: serializeMessage(message) }, { status: 201 })
}
