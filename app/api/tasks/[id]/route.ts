import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { requireRoles } from '@/lib/api-auth';
import { logAction } from '@/lib/audit';
import { toNum } from '@/lib/serializers';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const PatchSchema = z.object({
  title: z.string().min(2).optional(),
  description: z.string().optional(),
  status: z.enum(['OPEN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']).optional(),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).optional(),
  dueDate: z.string().datetime().optional().nullable(),
  employeeId: z.string().optional(),
  quoteId: z.string().optional().nullable(),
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

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAuth();
  if (session instanceof NextResponse) return session;

  const { id } = await params;

  const existing = await db.task.findUnique({
    where: { id },
    include: { employee: true },
  });
  if (!existing) {
    return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  }

  if (session.role === 'EMPLOYEE' && existing.employeeId !== session.id) {
    return NextResponse.json({ error: 'Forbidden: you can only edit your own tasks' }, { status: 403 });
  }
  if (session.role === 'CUSTOMER') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const data = PatchSchema.parse(body);

  const updateData: any = {};
  if (data.title !== undefined) updateData.title = data.title;
  if (data.description !== undefined) updateData.description = data.description;
  if (data.status !== undefined) {
    updateData.status = data.status;
    if (data.status === 'COMPLETED') {
      updateData.completedAt = new Date();
    } else if (existing.status === 'COMPLETED') {
      updateData.completedAt = null;
    }
  }
  if (data.priority !== undefined) updateData.priority = data.priority;
  if (data.dueDate !== undefined) updateData.dueDate = data.dueDate ? new Date(data.dueDate) : null;
  if (data.employeeId !== undefined) updateData.employeeId = data.employeeId;
  if (data.quoteId !== undefined) updateData.quoteId = data.quoteId;

  const task = await db.task.update({
    where: { id },
    data: updateData,
    include: { employee: true, quote: true },
  });

  await logAction({
    userId: session.id,
    action: 'TASK_UPDATE',
    entity: 'Task',
    entityId: task.id,
    details: `Updated task "${task.title}" ${data.status ? `status→${data.status}` : ''}`,
  });

  return NextResponse.json({ task: serializeTask(task) });
}
