import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { requireRoles } from '@/lib/api-auth';
import { logAction } from '@/lib/audit';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const QuerySchema = z.object({
  role: z.string().optional(),
  search: z.string().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

const EmployeeSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  fullName: z.string().min(2, 'Full name is required'),
  phone: z.string().optional(),
  role: z.enum(['EMPLOYEE', 'ADMIN']).default('EMPLOYEE'),
});

function serializeUser(u: any) {
  return {
    id: u.id,
    email: u.email,
    fullName: u.fullName,
    phone: u.phone,
    role: u.role,
    active: u.active,
    createdAt: u.createdAt,
    updatedAt: u.updatedAt,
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

  const roleErr = requireRoles(session, ['ADMIN']);
  if (roleErr) return roleErr;

  const { searchParams } = new URL(req.url);
  const parsed = QuerySchema.parse(Object.fromEntries(searchParams));

  const where: any = {};
  if (parsed.role) where.role = parsed.role;
  if (parsed.search) {
    where.OR = [
      { email: { contains: parsed.search } },
      { fullName: { contains: parsed.search } },
      { phone: { contains: parsed.search } },
    ];
  }

  const [users, total] = await Promise.all([
    db.user.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (parsed.page - 1) * parsed.limit,
      take: parsed.limit,
      select: { id: true, email: true, fullName: true, phone: true, role: true, active: true, createdAt: true, updatedAt: true },
    }),
    db.user.count({ where }),
  ]);

  return NextResponse.json({
    employees: users,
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

  const roleErr = requireRoles(session, ['ADMIN']);
  if (roleErr) return roleErr;

  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const data = EmployeeSchema.parse(body);

  const existing = await db.user.findUnique({ where: { email: data.email } });
  if (existing) {
    return NextResponse.json({ error: 'Employee with this email already exists' }, { status: 409 });
  }

  const passwordHash = await bcrypt.hash(data.password, 10);

  const user = await db.user.create({
    data: {
      email: data.email,
      password: passwordHash,
      fullName: data.fullName,
      phone: data.phone || undefined,
      role: data.role,
      active: true,
    },
    select: { id: true, email: true, fullName: true, phone: true, role: true, active: true, createdAt: true },
  });

  await logAction({
    userId: session.id,
    action: 'EMPLOYEE_CREATE',
    entity: 'User',
    entityId: user.id,
    details: `Created employee ${user.fullName} (${user.email}) role=${data.role}`,
  });

  return NextResponse.json({ employee: user }, { status: 201 });
}
