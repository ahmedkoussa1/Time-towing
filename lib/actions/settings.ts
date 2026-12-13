'use server';

import { db } from '@/lib/db';
import { z } from 'zod';
import { auditLog } from './audit';

const settingSchema = z.object({
  key: z.string().min(1),
  value: z.string().min(1),
});

export async function updateSetting(formData: FormData) {
  const parsed = settingSchema.safeParse({
    key: formData.get('key'),
    value: formData.get('value'),
  });
  if (!parsed.success) return { error: 'بيانات الإعداد غير صحيحة' };

  const { key, value } = parsed.data;
  await db.setting.upsert({
    where: { key },
    update: { value },
    create: { key, value },
  });
  await auditLog({ action: 'UPDATE_SETTING', entity: 'Setting', entityId: key, details: `تعديل الإعداد ${key}` });
}
