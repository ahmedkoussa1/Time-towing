import nodemailer from 'nodemailer'

/**
 * خادم إرسال البريد.
 * في التطوير، تُطبع الرسائل في وحدة التحكم بدلاً من إرسالها فعلياً
 * (ما لم تُضبط متغيرات SMTP في .env).
 */
export async function sendMail({
  to,
  subject,
  text,
  html,
}: {
  to: string
  subject: string
  text?: string
  html?: string
}): Promise<{ ok: boolean; info?: string; error?: string }> {
  const host = process.env.SMTP_HOST
  const port = Number(process.env.SMTP_PORT || 587)
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS

  if (!host || !user || !pass) {
    // وضع التطوير: لا يوجد خادم بريد حقيقي — اطبع المحتوى وسجل النجاح الوهمي
    console.log('[MAILER DEV]', { to, subject, text, html })
    return { ok: true, info: 'dev-mode (no SMTP configured)' }
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  })

  try {
    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM || 'info@timetowing.com',
      to,
      subject,
      text,
      html,
    })
    return { ok: true, info: info.messageId }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    return { ok: false, error: message }
  }
}

/**
 * إشعار administrator بامتلاك طلب عرض سعر جديد.
 */
export async function notifyNewQuote(customerName: string, quoteId: string) {
  const notifyEmail = process.env.NOTIFY_EMAIL || process.env.SMTP_FROM || 'admin@timetowing.com'
  return sendMail({
    to: notifyEmail,
    subject: `[Time Towing] New quote request from ${customerName}`,
    text: `A new quote request was submitted by ${customerName} (ID: ${quoteId}).\nCheck the admin panel: ${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/admin/quotes`,
  })
}
