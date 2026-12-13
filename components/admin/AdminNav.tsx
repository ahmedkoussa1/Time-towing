'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLocale } from '@/hooks/useLocale'

const ITEMS = [
  { key: 'dashboard', href: '/admin', labelKey: 'dashboard' },
  { key: 'quotes', href: '/admin/quotes', labelKey: 'quotesTitle' },
  { key: 'tasks', href: '/admin/tasks', labelKey: 'tasksTitle' },
  { key: 'messages', href: '/admin/messages', labelKey: 'messagesTitle' },
  { key: 'employees', href: '/admin/employees', labelKey: 'employeesTitle' },
  { key: 'settings', href: '/admin/settings', labelKey: 'settings' },
  { key: 'audit', href: '/admin/audit-logs', labelKey: 'auditTitle' },
]

export function AdminNav() {
  const { t } = useLocale()
  const pathname = usePathname()

  return (
    <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 border-r border-line bg-card z-40">
      <div className="flex items-center gap-2 px-5 py-4">
        <span className="rounded-md bg-accent px-2 py-1 text-xs font-bold text-bg">TT</span>
        <span className="font-bold text-lg tracking-tight text-ink">Time Towing</span>
      </div>
      <nav className="mt-2 space-y-1 px-3">
        {ITEMS.map((item) => {
          const active = pathname === item.href
          return (
            <Link
              key={item.key}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                active
                  ? 'bg-primary text-bg'
                  : 'text-muted hover:text-ink hover:bg-accent/10'
              }`}
            >
              {t(item.labelKey)}
            </Link>
          )
        })}
      </nav>
      <div className="mt-auto px-4 py-6 text-xs text-muted">
        Admin Panel
      </div>
    </aside>
  )
}
