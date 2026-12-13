/**
 * محدد معدّل بسيط داخل العملية (in-memory rate limiter).
 * مفتاح معرّف بواسطة عنوان IP أو معرّف مخصص، يحد من عدد الطلبات في نافذة زمنية.
 * 적합 للمواقع متوسطة الحجم؛ للإنتاج مع خوادم متعددة يُنصح باستخدام Redis.
 */
interface Record {
  count: number
  resetAt: number
}

const store = new Map<string, Record>()

export function rateLimit({
  key,
  limit = 5,
  windowMs = 60 * 1000,
}: {
  key: string
  limit?: number
  windowMs?: number
}): { allowed: boolean; remaining: number; resetAt: number } {
  const now = Date.now()
  const record = store.get(key)

  if (!record || now > record.resetAt) {
    store.set(key, { count: 1, resetAt: now + windowMs })
    return { allowed: true, remaining: limit - 1, resetAt: now + windowMs }
  }

  if (record.count >= limit) {
    return { allowed: false, remaining: 0, resetAt: record.resetAt }
  }

  record.count += 1
  return { allowed: true, remaining: limit - record.count, resetAt: record.resetAt }
}
