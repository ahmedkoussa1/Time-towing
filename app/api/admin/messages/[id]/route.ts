import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getSession } from '@/lib/auth'
import { authorize, requireRoles } from '@/lib/api-auth'
import { logAction } from '@/lib/audit'
import { z } from 'zod'

export const dynamic = 'force-dynamic'

const PatchSchema = z.object({
  status: z.enum(['NEW', 'READ', 'REPLIED']).optional(),
})

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } },
) {
  const { session, error } = await authorize()
  if (error) return error
  const roleErr = requireRoles(session, ['ADMIN', 'EMPLOYEE'])
  if (roleErr) return roleErr

  const existing = await db.contactMessage.findUnique({ where: { id: params.id } })
  if (!existing) {
    return NextResponse.json({ error: 'Message not found' }, { status: 404 })
  }

  let body: any
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const data = PatchSchema.parse(body)

  const message = await db.contactMessage.update({
    where: { id: params.id },
    data: { ...(data.status !== undefined ? { status: data.status } : {}) },
  })

  await logAction({
    userId: session!.id,
    action: 'MESSAGE_UPDATE',
    entity: 'ContactMessage',
    entityId: message.id,
    details: `Message #${message.id} status → ${message.status}`,
  })

  return NextResponse.json({ message })
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } },
) {
  const { session, error } = await authorize()
  if (error) return error
  const roleErr = requireRoles(session, ['ADMIN'])
  if (roleErr) return roleErr

  await db.contactMessage.delete({ where: { id: params.id } })

  await logAction({
    userId: session!.id,
    action: 'MESSAGE_DELETE',
    entity: 'ContactMessage',
    entityId: params.id,
    details: `Deleted contact message #${params.id}`,
  })

  return NextResponse.json({ success: true })
}
