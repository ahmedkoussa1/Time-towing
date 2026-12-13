import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { locales, type Locale } from '@/lib/i18n'

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { locale?: string }
    const locale = body.locale
    if (!locales.includes(locale as Locale)) {
      return NextResponse.json({ error: 'Invalid locale' }, { status: 400 })
    }

    const response = NextResponse.json({ ok: true })
    response.cookies.set('locale', locale as string, {
      path: '/',
      maxAge: 60 * 60 * 24 * 365, // سنة واحدة
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
    })
    return response
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
}

export async function GET() {
  const cookieStore = await cookies()
  const locale = cookieStore.get('locale')?.value ?? 'en'
  return NextResponse.json({ locale })
}
