import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getSession } from '@/lib/auth'
import { authorize, requireRoles } from '@/lib/api-auth'
import { logAction } from '@/lib/audit'
import { z } from 'zod'

export const dynamic = 'force-dynamic'

const QuerySchema = z.object({
  status: z.string().optional(),
  search: z.string().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
})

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
  }
}

/**
 * GET /api/admin/messages — رسائل نموذج الاتصال (أدمن وموظف)
 */
export async function GET(req: Request) {
  const { session, error } = await authorize()
  if (error) return error
  const roleErr = requireRoles(session, ['ADMIN', 'EMPLOYEE'])
  if (roleErr) return roleErr

  const { searchParams } = new URL(req.url)
  const parsed = QuerySchema.parse(Object.fromEntries(searchParams))

  const where: any = {}
  if (parsed.status) where.status = parsed.status
  if (parsed.search) {
    where.OR = [
      { name: { contains: parsed.search } },
      { phone: { contains: parsed.search } },
      { email: { contains: parsed.search } },
      { message: { contains: parsed.search } },
    ]
  }

  const [messages, total] = await Promise.all([
    db.contactMessage.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (parsed.page - 1) * parsed.limit,
      take: parsed.limit,
    }),
    db.contactMessage.count({ where }),
  ])

  return NextResponse.json({
    messages: messages.map(serializeMessage),
    pagination: { page: parsed.page, limit: parsed.limit, total, pages: Math.ceil(total / parsed.limit) },
  })
}

/**
 * POST /api/admin/messages — ( reserve )
 */
export async function POST() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 })
}
