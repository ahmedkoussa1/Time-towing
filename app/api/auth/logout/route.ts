import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { db } from '@/lib/db';
import { getSession, clearAuthCookie } from '@/lib/auth';
import { logAction } from '@/lib/audit';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const session = await getSession();

  if (session) {
    await db.session.deleteMany({ where: { userId: session.id } });

    await logAction({
      userId: session.id,
      action: 'LOGOUT',
      entity: 'User',
      entityId: session.id,
      details: `User ${session.email} logged out`,
    });
  }

  await clearAuthCookie();

  return NextResponse.json({ success: true, message: 'Logged out' });
}
