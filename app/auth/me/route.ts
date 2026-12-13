import { getSession } from '@/lib/auth';
import { db } from '@/lib/db';

export async function GET() {
  const session = await getSession();
  if (!session) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'content-type': 'application/json' },
    });
  }
  const user = await db.user.findUnique({
    where: { id: session.id },
    select: { id: true, email: true, fullName: true, phone: true, role: true, active: true, createdAt: true },
  });
  if (!user) {
    return new Response(JSON.stringify({ error: 'User not found' }), {
      status: 404,
      headers: { 'content-type': 'application/json' },
    });
  }
  return Response.json({ user });
}
