import { TextEncoder } from 'node:util'

/**
 * مفتاح توقيع جلسات JWT.
 * في الإنتاج يجب توفيره عبر متغير البيئة JWT_SECRET (32 حرفاً على الأقل).
 */
export function getJwtSecret(): Uint8Array {
  return new TextEncoder().encode(
    process.env.JWT_SECRET || 'change-this-secret-to-a-strong-random-string-32-chars-min',
  )
}
