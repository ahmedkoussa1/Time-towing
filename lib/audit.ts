import { db } from '@/lib/db';

export async function logAction(params: {
  userId?: string;
  action: string;
  entity?: string;
  entityId?: string;
  details?: string;
}) {
  return db.auditLog.create({
    data: {
      userId: params.userId ?? null,
      action: params.action,
      entity: params.entity ?? null,
      entityId: params.entityId ?? null,
      details: params.details ?? null,
    },
  });
}
