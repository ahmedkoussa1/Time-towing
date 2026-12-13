import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getSession } from '@/lib/auth'
import { authorize, requireRoles } from '@/lib/api-auth'
import { toNum } from '@/lib/serializers'
import { z } from 'zod'

export const dynamic = 'force-dynamic'

const QuerySchema = z.object({
  export: z.enum(['csv']).optional(),
  type: z.enum(['quotes', 'tasks', 'messages', 'users']).optional().default('quotes'),
})

/**
 * GET /api/admin/reports — تقارير تُصدر كـ CSV عند passing ?export=csv
 */
export async function GET(req: Request) {
  const { session, error } = await authorize()
  if (error) return error
  const roleErr = requireRoles(session, ['ADMIN'])
  if (roleErr) return roleErr

  const { searchParams } = new URL(req.url)
  const parsed = QuerySchema.parse(Object.fromEntries(searchParams))
  const type = parsed.type || 'quotes'

  let rows: Record<string, unknown>[] = []

  if (type === 'quotes') {
    const quotes = await db.quote.findMany({
      orderBy: { createdAt: 'desc' },
      include: { customer: true, service: true },
    })
    rows = quotes.map((q) => ({
      id: q.id,
      customer: q.customer?.name,
      phone: q.customer?.phone,
      vehicle: `${q.vehicleYear || ''} ${q.vehicleMake || ''} ${q.vehicleModel || ''}`.trim(),
      address: q.pickupAddress,
      city: q.city,
      service: q.service?.name || '',
      status: q.status,
      estimatedPrice: toNum(q.estimatedPrice),
      createdAt: q.createdAt,
    }))
  } else if (type === 'tasks') {
    const tasks = await db.task.findMany({
      orderBy: { createdAt: 'desc' },
      include: { employee: true, quote: true },
    })
    rows = tasks.map((t) => ({
      id: t.id,
      title: t.title,
      employee: t.employee?.fullName,
      quoteId: t.quoteId || '',
      status: t.status,
      priority: t.priority,
      dueDate: t.dueDate,
      createdAt: t.createdAt,
    }))
  } else if (type === 'messages') {
    const messages = await db.contactMessage.findMany({ orderBy: { createdAt: 'desc' } })
    rows = messages.map((m) => ({
      id: m.id,
      name: m.name,
      phone: m.phone,
      email: m.email || '',
      city: m.city,
      message: m.message,
      status: m.status,
      createdAt: m.createdAt,
    }))
  } else if (type === 'users') {
    const users = await db.user.findMany({ orderBy: { createdAt: 'desc' } })
    rows = users.map((u) => ({
      id: u.id,
      email: u.email,
      fullName: u.fullName,
      phone: u.phone || '',
      role: u.role,
      active: u.active,
      createdAt: u.createdAt,
    }))
  }

  if (parsed.export === 'csv') {
    const headers = Object.keys(rows[0] ?? {})
    const escape = (v: unknown) => {
      const s = String(v ?? '')
      if (s.includes(',') || s.includes('"') || s.includes('\n')) {
        return `"${s.replace(/"/g, '""')}"`
      }
      return s
    }
    const csv = [headers.join(','), ...rows.map((r) => headers.map((h) => escape(r[h])).join(','))].join('\n')
    return new NextResponse(csv, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename=timetowing-${type}-report.csv`,
      },
    })
  }

  return NextResponse.json({ type, count: rows.length, rows })
}
