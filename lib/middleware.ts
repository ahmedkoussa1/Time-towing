import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'change-this-secret-to-a-strong-random-string-32-chars-min');

export type SessionPayload = {
  id: string;
  email: string;
  role: string;
  fullName: string;
};

export async function getSessionFromRequest(request: NextRequest): Promise<SessionPayload | null> {
  const token = request.cookies.get('timetowing_token')?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as unknown as SessionPayload;
  } catch {
    return null;
  }
}

export type MiddlewareHandler = (request: NextRequest, session: SessionPayload) => Promise<NextResponse> | NextResponse;

function redirectToLogin(request: NextRequest) {
  const url = new URL('/login', request.url);
  url.searchParams.set('callbackUrl', request.nextUrl.pathname);
  return NextResponse.redirect(url);
}

export function withAuth(handler: MiddlewareHandler) {
  return async function (request: NextRequest): Promise<NextResponse> {
    const session = await getSessionFromRequest(request);
    if (!session) return redirectToLogin(request);
    return handler(request, session);
  };
}

export function withRole(allowedRoles: string[], handler: MiddlewareHandler) {
  return withAuth(async (request, session) => {
    if (!allowedRoles.includes(session.role)) {
      return NextResponse.redirect(new URL('/employee?error=unauthorized', request.url));
    }
    return handler(request, session);
  });
}

export function withAdmin(handler: MiddlewareHandler) {
  return withRole(['ADMIN'], handler);
}

export function withEmployee(handler: MiddlewareHandler) {
  return withRole(['EMPLOYEE', 'ADMIN'], handler);
}
