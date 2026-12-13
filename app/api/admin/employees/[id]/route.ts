import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getSession } from '@/lib/auth'
import { authorize, requireRoles } from '@/lib/api-auth'
import { logAction } from '@/lib/audit'
import { z } from 'zod'

export const dynamic = 'force-dynamic'

const PatchSchema = z.object({
  active: z.boolean().optional(),
  role: z.enum(['ADMIN', 'EMPLOYEE']).optional(),
})

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } },
) {
  const { session, error } = await authorize()
  if (error) return error
  const roleErr = requireRoles(session, ['ADMIN'])
  if (roleErr) return roleErr

  if (params.id === session!.id) {
    return NextResponse.json({ error: 'Cannot modify your own account' }, { status: 400 })
  }

  const existing = await db.user.findUnique({ where: { id: params.id } })
  if (!existing || existing.role === 'CUSTOMER') {
    return NextResponse.json({ error: 'Employee not found' }, { status: 404 })
  }

  let body: any
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const data = PatchSchema.parse(body)

  const user = await db.user.update({
    where: { id: params.id },
    data: {
      ...(data.active !== undefined ? { active: data.active } : {}),
      ...(data.role !== undefined ? { role: data.role } : {}),
    },
    select: { id: true, email: true, fullName: true, phone: true, role: true, active: true },
  })

  await logAction({
    userId: session!.id,
    action: 'EMPLOYEE_UPDATE',
    entity: 'User',
    entityId: user.id,
    details: `Updated employee ${user.fullName}`,
  })

  return NextResponse.json({ employee: user })
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } },
) {
  const { session, error } = await authorize()
  if (error) return error
  const roleErr = requireRoles(session, ['ADMIN'])
  if (roleErr) return roleErr

  const existing = await db.user.findUnique({ where: { id: params.id } })
  if (!existing || existing.role === 'CUSTOMER') {
    return NextResponse.json({ error: 'Employee not found' }, { status: 404 })
  }

  await db.user.delete({ where: { id: params.id } })

  await logAction({
    userId: session!.id,
    action: 'EMPLOYEE_DELETE',
    entity: 'User',
    entityId: params.id,
    details: `Deleted employee ${existing.fullName}`,
  })

  return NextResponse.json({ success: true })
}
