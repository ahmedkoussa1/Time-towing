import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { db } from '@/lib/db'
import { signToken, setAuthCookie } from '@/lib/auth'
import { registerSchema } from '@/lib/validations'
import bcrypt from 'bcryptjs'
import { logAction } from '@/lib/audit'

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  let body: any
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const data = registerSchema.parse(body)

  const existing = await db.user.findUnique({ where: { email: data.email } })
  if (existing) {
    return NextResponse.json({ error: 'User with this email already exists' }, { status: 409 })
  }

  const passwordHash = await bcrypt.hash(data.password, 10)

  const user = await db.user.create({
    data: {
      email: data.email,
      password: passwordHash,
      fullName: data.fullName,
      phone: data.phone,
      role: data.role,
      active: true,
    },
  })

  const token = await signToken({
    id: user.id,
    email: user.email,
    role: user.role,
    fullName: user.fullName,
  })

  await db.session.create({
    data: {
      userId: user.id,
      token,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  })

  await setAuthCookie(token)

  await logAction({
    userId: user.id,
    action: 'REGISTER',
    entity: 'User',
    entityId: user.id,
    details: `New user registered: ${user.email} (${user.role})`,
  })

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
  })
}
