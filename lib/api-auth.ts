import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';

export type Role = 'CUSTOMER' | 'EMPLOYEE' | 'ADMIN';

export interface AuthSession {
  id: string;
  email: string;
  role: string;
  fullName: string;
}

/**
 * Verify the caller is authenticated using the timetowing_token cookie.
 * Returns { session } on success or { error } response to send (401).
 */
export async function authorize(): Promise<{
  session: AuthSession | null;
  error: NextResponse | null;
}> {
  const session = await getSession();
  if (!session) {
    return {
      session: null,
      error: NextResponse.json({ error: 'Unauthorized: please log in' }, { status: 401 }),
    };
  }
  return { session, error: null };
}

/**
 * Role-based access control. Returns a 403 response when the session is not
 * in the allowed roles, otherwise null.
 */
export function requireRoles(session: AuthSession | null, allowed: Role[]): NextResponse | null {
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  if (!allowed.includes(session.role as Role)) {
    return NextResponse.json({ error: 'Forbidden: insufficient permissions' }, { status: 403 });
  }
  return null;
}
