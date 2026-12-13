'use server';

import { db } from '@/lib/db';
import { z } from 'zod';
import { auditLog } from './audit';

const statusSchema = z.object({
  id: z.string().min(1),
  status: z.enum(['NEW', 'READ', 'REPLIED']),
});

export async function updateMessageStatus(formData: FormData) {
  const parsed = statusSchema.safeParse({
    id: formData.get('id'),
    status: formData.get('status'),
  });
  if (!parsed.success) return { error: 'حالة غير صحيحة' };

  const message = await db.contactMessage.findUnique({ where: { id: parsed.data.id } });
  if (!message) return { error: 'الرسالة غير موجودة' };

  await db.contactMessage.update({ where: { id: parsed.data.id }, data: { status: parsed.data.status } });
  await auditLog({
    action: 'UPDATE_MESSAGE',
    entity: 'ContactMessage',
    entityId: parsed.data.id,
    details: `تعديل حالة الرسالة #${parsed.data.id.slice(-6)} إلى ${parsed.data.status}`,
  });
}
