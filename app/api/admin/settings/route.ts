import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { requireRoles } from '@/lib/api-auth';
import { logAction } from '@/lib/audit';
import { settingSchema } from '@/lib/validations';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

async function requireAuth() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized: please log in' }, { status: 401 });
  }
  return session;
}

export async function GET(_req: Request) {
  const session = await requireAuth();
  if (session instanceof NextResponse) return session;

  const roleErr = requireRoles(session, ['ADMIN']);
  if (roleErr) return roleErr;

  const settings = await db.setting.findMany({ orderBy: { key: 'asc' } });

  return NextResponse.json({
    settings: settings.map((s) => ({ key: s.key, value: s.value })),
  });
}

export async function PATCH(req: Request) {
  const session = await requireAuth();
  if (session instanceof NextResponse) return session;

  const roleErr = requireRoles(session, ['ADMIN']);
  if (roleErr) return roleErr;

  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  let updates: { key: string; value: string }[];
  if (Array.isArray(body.settings)) {
    updates = body.settings;
  } else {
    updates = [body];
  }

  const results = [];
  for (const u of updates) {
    const data = settingSchema.parse(u);
    const setting = await db.setting.upsert({
      where: { key: data.key },
      update: { value: data.value },
      create: { key: data.key, value: data.value },
    });
    await logAction({
      userId: session.id,
      action: 'SETTING_UPDATE',
      entity: 'Setting',
      entityId: setting.id,
      details: `Updated setting ${setting.key}`,
    });
    results.push({ key: setting.key, value: setting.value });
  }

  return NextResponse.json({ settings: results });
}
