'use client'

import { useEffect, useState } from 'react'
import { useLocale } from '@/hooks/useLocale'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

const STATUS_LABEL_KEY: Record<string, string> = {
  OPEN: 'taskStatusOpen',
  IN_PROGRESS: 'taskStatusInProgress',
  COMPLETED: 'taskStatusCompleted',
  CANCELLED: 'taskStatusCancelled',
}
const STATUS_VARIANT: Record<string, string> = {
  OPEN: 'outline',
  IN_PROGRESS: 'default',
  COMPLETED: 'success',
  CANCELLED: 'destructive',
}

async function api(path: string, init?: RequestInit) {
  const res = await fetch(path, init)
  if (!res.ok) throw new Error('API error')
  return res.json()
}

export default function EmployeeDashboard() {
  const { t } = useLocale()
  const [stats, setStats] = useState({ total: 0, open: 0, inProgress: 0, completed: 0 })
  const [tasks, setTasks] = useState<any[]>([])
  const [quotes, setQuotes] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const [tData, qData] = await Promise.all([
          api('/api/tasks?limit=100'),
          api('/api/quotes?limit=5'),
        ])
        if (!cancelled) {
          const ts = tData.tasks ?? []
          setStats({
            total: ts.length,
            open: ts.filter((ta: any) => ta.status === 'OPEN').length,
            inProgress: ts.filter((ta: any) => ta.status === 'IN_PROGRESS').length,
            completed: ts.filter((ta: any) => ta.status === 'COMPLETED').length,
          })
          setTasks(ts.slice(0, 5))
          setQuotes(qData.quotes ?? [])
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
    { title: t('dashboardTotalTasks'), value: stats.total },
    { title: t('dashboardOpenTasks'), value: stats.open },
    { title: t('taskStatusInProgress'), value: stats.inProgress },
    { title: t('dashboardCompletedTasks'), value: stats.completed },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">{t('dashboard')}</h1>
        <p className="text-muted">{t('dashboardWelcome')}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {cards.map((c, i) => (
          <Card key={i} className="p-5">
            <CardTitle className="text-sm font-semibold text-muted">{c.title}</CardTitle>
            <div className="text-3xl font-bold text-ink mt-1">{c.value}</div>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between mb-3">
            <CardTitle className="text-sm font-semibold text-muted">{t('taskMyTasks')}</CardTitle>
            <Button size="sm" asChild>
              <a href="/employee/tasks">{t('dashboardViewAll')}</a>
            </Button>
          </div>
          <CardContent>
            {tasks.length ? (
              <ul className="space-y-3">
                {tasks.map((ta) => (
                  <li key={ta.id} className="flex items-center justify-between py-2 border-b border-line/50 last:border-0">
                    <div className="text-sm font-medium text-ink truncate max-w-[140px]">{ta.title}</div>
                    <Badge variant={(STATUS_VARIANT[ta.status] || 'outline') as 'default' | 'secondary' | 'destructive' | 'outline'} className="text-xs">
                      {t(STATUS_LABEL_KEY[ta.status] || ta.status)}
                    </Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-muted">{t('dashboardNoTasks')}</p>
            )}
          </CardContent>
        </Card>
        <Card className="col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between mb-3">
            <CardTitle className="text-sm font-semibold text-muted">{t('quotesTitle')}</CardTitle>
            <Button size="sm" asChild>
              <a href="/employee/quotes">{t('dashboardViewAll')}</a>
            </Button>
          </div>
          <CardContent>
            {quotes.length ? (
              <ul className="space-y-3">
                {quotes.map((q) => (
                  <li key={q.id} className="flex items-center justify-between py-2 border-b border-line/50 last:border-0">
                    <div className="text-sm font-medium text-ink truncate max-w-[140px]">
                      {q.customer?.name || q.pickupAddress}
                    </div>
                    <div className="text-right text-xs text-muted">
                      ${Number(q.estimatedPrice || 0).toLocaleString()}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-muted">{t('dashboardNoQuotes')}</p>
            )}
          </CardContent>
        </Card>
      </div>

      {loading && <p className="text-muted animate-pulse">{t('loading')}</p>}
    </div>
  )
}
