'use client'

import { useEffect, useState } from 'react'
import { useLocale } from '@/hooks/useLocale'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

const STATUS_LABEL_KEY: Record<string, string> = {
  PENDING: 'quotesStatusPending',
  ACCEPTED: 'quotesStatusAccepted',
  REJECTED: 'quotesStatusRejected',
  COMPLETED: 'quotesStatusCompleted',
  CANCELLED: 'quotesStatusCancelled',
}
const STATUS_VARIANT: Record<string, string> = {
  PENDING: 'outline',
  ACCEPTED: 'default',
  REJECTED: 'destructive',
  COMPLETED: 'success',
  CANCELLED: 'secondary',
}

async function api(path: string, init?: RequestInit) {
  const res = await fetch(path, init)
  if (!res.ok) throw new Error('API error')
  return res.json()
}

export default function AdminDashboard() {
  const { t } = useLocale()
  const [stats, setStats] = useState({
    quotes: 0,
    pending: 0,
    tasks: 0,
    openTasks: 0,
    messages: 0,
    employees: 0,
  })
  const [recent, setRecent] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const [q, p, ts, op, m, e, rq] = await Promise.all([
          api('/api/admin/quotes?limit=1'),
          api('/api/admin/quotes?status=PENDING&limit=1'),
          api('/api/admin/tasks?limit=1'),
          api('/api/admin/tasks?status=OPEN&limit=1'),
          api('/api/admin/messages?status=NEW&limit=1'),
          api('/api/admin/employees?limit=1'),
          api('/api/admin/quotes?limit=5'),
        ])
        if (!cancelled) {
          setStats({
            quotes: q.pagination?.total ?? 0,
            pending: p.pagination?.total ?? 0,
            tasks: ts.pagination?.total ?? 0,
            openTasks: op.pagination?.total ?? 0,
            messages: m.pagination?.total ?? 0,
            employees: e.pagination?.total ?? 0,
          })
          setRecent(rq.quotes ?? [])
          setLoading(false)
        }
      } catch {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const cards = [
    { title: t('quotesTitle'), value: stats.quotes, sub: t('quotesStatusPending') + ': ' + stats.pending },
    { title: t('tasksTitle'), value: stats.tasks, sub: t('taskStatusOpen') + ': ' + stats.openTasks },
    { title: t('messagesTitle'), value: stats.messages, sub: t('messagesStatusNew') },
    { title: t('employeesTitle'), value: stats.employees, sub: '' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink">{t('dashboard')}</h1>
          <p className="text-muted">{t('dashboardWelcome')}</p>
        </div>
        <div className="flex gap-3">
          <Button asChild>
            <a href="/admin/quotes">{t('quotesTitle')}</a>
          </Button>
          <Button asChild variant="outline">
            <a href="/admin/tasks">{t('tasksTitle')}</a>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {cards.map((c, i) => (
          <Card key={i} className="p-5">
            <CardTitle className="text-sm font-semibold text-muted">{c.title}</CardTitle>
            <div className="text-3xl font-bold text-ink mt-1">{c.value}</div>
            {c.sub && <p className="text-xs text-muted mt-1">{c.sub}</p>}
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between mb-3">
            <CardTitle className="text-sm font-semibold text-muted">{t('recentQuotes')}</CardTitle>
            <Button size="sm" asChild>
              <a href="/admin/quotes">{t('dashboardViewAll')}</a>
            </Button>
          </div>
          <CardContent>
            {recent.length ? (
              <ul className="space-y-3">
                {recent.map((q) => (
                  <li key={q.id} className="flex items-center justify-between py-2 border-b border-line/50 last:border-0">
                    <div className="text-sm font-medium text-ink truncate max-w-[140px]">
                      {q.customer?.name || q.pickupAddress}
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-ink">
                        ${Number(q.estimatedPrice || 0).toLocaleString()}
                      </div>
                      <Badge variant={(STATUS_VARIANT[q.status] || 'outline') as 'default' | 'secondary' | 'destructive' | 'outline'} className="text-xs mt-1">
                        {t(STATUS_LABEL_KEY[q.status] || q.status)}
                      </Badge>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-muted">{t('dashboardNoQuotes')}</p>
            )}
          </CardContent>
        </Card>
        <Card className="col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between mb-3">
            <CardTitle className="text-sm font-semibold text-muted">{t('recentTasks')}</CardTitle>
            <Button size="sm" asChild>
              <a href="/admin/tasks">{t('dashboardViewAll')}</a>
            </Button>
          </div>
          <CardContent>
            <p className="text-xs text-muted">{t('dashboardNoTasks')}</p>
          </CardContent>
        </Card>
      </div>

      {loading && <p className="text-muted animate-pulse">{t('loading')}</p>}
    </div>
  )
}
