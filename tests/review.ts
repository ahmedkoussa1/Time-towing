import { existsSync } from 'node:fs'
import { db } from '../lib/db.ts'

async function main() {
  const checks: { name: string; ok: boolean; detail?: string }[] = []

  function check(name: string, ok: boolean, detail?: string) {
    checks.push({ name, ok, detail })
  }

  // 1. متغيرات البيئة
  check('.env موجود', existsSync('.env'))

  // 2. ملفات المسارات الأساسية المطلوبة من التكامل
  const requiredRoutes = [
    'app/api/quotes/route.ts',
    'app/api/messages/route.ts',
    'app/api/auth/register/route.ts',
    'app/api/auth/login/route.ts',
    'app/api/auth/logout/route.ts',
    'app/api/auth/me/route.ts',
    'app/api/locale/route.ts',
    'app/api/admin/quotes/route.ts',
    'app/api/admin/tasks/route.ts',
    'app/api/admin/employees/route.ts',
    'app/api/admin/employees/[id]/route.ts',
    'app/api/admin/messages/route.ts',
    'app/api/admin/messages/[id]/route.ts',
    'app/api/admin/settings/route.ts',
    'app/api/admin/audit-logs/route.ts',
    'app/api/admin/reports/route.ts',
    'app/api/tasks/route.ts',
    'app/api/tasks/[id]/route.ts',
  ]
  for (const r of requiredRoutes) {
    check(`مسار API: ${r.split('/').pop()}`, existsSync(r))
  }

  // 3. اتصال قاعدة البيانات وعد الجداول
  let dbOk = false
  let tableInfo = ''
  try {
    const [users, quotes, tasks, messages, employees] = await Promise.all([
      db.user.count(),
      db.quote.count(),
      db.task.count(),
      db.contactMessage.count(),
      db.user.count({ where: { role: 'EMPLOYEE' } }),
    ])
    dbOk = true
    tableInfo = `مستخدمون=${users}, عروض=${quotes}, مهام=${tasks}, رسائل=${messages}, موظفون=${employees}`
  } catch (err: any) {
    tableInfo = err.message
  }
  check('قاعدة البيانات متصلة (Prisma + SQLite)', dbOk, tableInfo)

  // 4. لغة افتراضية وقواميس
  const { locales, defaultLocale } = await import('../lib/i18n.ts')
  check('اللغات المدعومة: en, es', JSON.stringify(locales) === '["en","es"]')
  check('اللغة الافتراضية: en', defaultLocale === 'en')

  // النتائج
  let failed = 0
  console.log('🔎 مراجعة Time Towing — نتائج التحقق:\n')
  for (const c of checks) {
    console.log(`${c.ok ? '✅' : '❌'} ${c.name}${c.detail ? ` — ${c.detail}` : ''}`)
    if (!c.ok) failed++
  }
  console.log(
    `\nالنتيجة: ${checks.length - failed}/${checks.length} ناجح${
      failed > 0 ? ' — هناك فشل، يرجى مراجعة REVIEW_NOTES.md' : ''
    }`,
  )
  process.exit(failed > 0 ? 1 : 0)
}

main()
