'use server';

import { db } from '@/lib/db';

export async function auditLog(data: {
  userId?: string | null;
  action: string;
  entity?: string | null;
  entityId?: string | null;
  details?: string | null;
}) {
  await db.auditLog.create({
    data: {
      userId: data.userId ?? null,
      action: data.action,
      entity: data.entity ?? null,
      entityId: data.entityId ?? null,
      details: data.details ?? null,
    },
  });
}
