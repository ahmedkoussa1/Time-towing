import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { requireRoles } from '@/lib/api-auth';
import { logAction } from '@/lib/audit';
import { taskSchema } from '@/lib/validations';
import { toNum } from '@/lib/serializers';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const QuerySchema = z.object({
  employeeId: z.string().optional(),
  quoteId: z.string().optional(),
  status: z.string().optional(),
  priority: z.string().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

function serializeTask(t: any) {
  return {
    id: t.id,
    title: t.title,
    description: t.description,
    employeeId: t.employeeId,
    quoteId: t.quoteId,
    status: t.status,
    priority: t.priority,
    dueDate: t.dueDate,
    completedAt: t.completedAt,
    createdAt: t.createdAt,
    updatedAt: t.updatedAt,
    employee: t.employee
      ? { id: t.employee.id, email: t.employee.email, fullName: t.employee.fullName, role: t.employee.role }
      : null,
    quote: t.quote ? { id: t.quote.id, status: t.quote.status } : null,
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
  if (parsed.employeeId) where.employeeId = parsed.employeeId;
  if (parsed.quoteId) where.quoteId = parsed.quoteId;
  if (parsed.status) where.status = parsed.status;
  if (parsed.priority) where.priority = parsed.priority;

  if (session.role === 'EMPLOYEE') {
    where.employeeId = session.id;
  }

  const [tasks, total] = await Promise.all([
    db.task.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (parsed.page - 1) * parsed.limit,
      take: parsed.limit,
      include: { employee: true, quote: true },
    }),
    db.task.count({ where }),
  ]);

  return NextResponse.json({
    tasks: tasks.map(serializeTask),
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

  const data = taskSchema.parse(body);

  const employee = await db.user.findUnique({ where: { id: data.employeeId } });
  if (!employee) {
    return NextResponse.json({ error: 'Employee not found' }, { status: 404 });
  }

  if (data.quoteId) {
    const quote = await db.quote.findUnique({ where: { id: data.quoteId } });
    if (!quote) {
      return NextResponse.json({ error: 'Quote not found' }, { status: 404 });
    }
  }

  const task = await db.task.create({
    data: {
      title: data.title,
      description: data.description || undefined,
      employeeId: data.employeeId,
      quoteId: data.quoteId || undefined,
      status: data.status,
      priority: data.priority,
      dueDate: data.dueDate ? new Date(data.dueDate) : null,
    },
    include: { employee: true, quote: true },
  });

  await logAction({
    userId: session.id,
    action: 'TASK_CREATE',
    entity: 'Task',
    entityId: task.id,
    details: `Created task "${task.title}" assigned to ${employee.fullName}`,
  });

  return NextResponse.json({ task: serializeTask(task) }, { status: 201 });
}
