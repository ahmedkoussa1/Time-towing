import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'change-this-secret-to-a-strong-random-string-32-chars-min');

interface SessionPayload {
  id: string;
  email: string;
  role: string;
  fullName: string;
}

async function getSession(request: NextRequest): Promise<SessionPayload | null> {
  const token = request.cookies.get('timetowing_token')?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as unknown as SessionPayload;
  } catch {
    return null;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const session = await getSession(request);

  // مسار تسجيل الدخول: إذا كان المستخدم مسجلاً، نحوّله للوحته حسب الدور
  if (pathname === '/login') {
    if (session) {
      if (session.role === 'ADMIN') {
        return NextResponse.redirect(new URL('/admin', request.url));
      }
      return NextResponse.redirect(new URL('/employee', request.url));
    }
    const response = NextResponse.next();
    response.headers.set('Cache-Control', 'no-store, must-revalidate');
    return response;
  }

  // حماية مسارات الأدمن (/admin/*) — الأدمن فقط
  if (pathname.startsWith('/admin')) {
    if (!session) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (session.role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/employee?error=unauthorized_admin_access', request.url));
    }
  }

  // حماية مسارات العامل (/employee/*) — requiere مصادقة
  if (pathname.startsWith('/employee')) {
    if (!session) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/employee/:path*', '/login'],
};
