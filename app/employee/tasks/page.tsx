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
const PRIORITY_LABEL_KEY: Record<string, string> = {
  LOW: 'taskPriorityLow',
  MEDIUM: 'taskPriorityMedium',
  HIGH: 'taskPriorityHigh',
  URGENT: 'taskPriorityUrgent',
};

async function api(path: string, init?: RequestInit) {
  const res = await fetch(path, init)
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error || 'API error')
  }
  return res.json()
}

export default function EmployeeTasks() {
  const { t } = useLocale()
  const [tasks, setTasks] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const data = await api('/api/tasks?limit=100')
        if (!cancelled) {
          setTasks(data.tasks ?? [])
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

  const updateStatus = async (id: string, status: string) => {
    try {
      await api(`/api/tasks/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      setTasks(tasks.map((ta) => (ta.id === id ? { ...ta, status } : ta)))
    } catch (err: any) {
      setError(err.message || t('error'))
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink">{t('taskMyTasks')}</h1>
          <p className="text-muted">تحديث حالة المهام الموكلة إليك.</p>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4 text-xs text-destructive">
          {error}
        </div>
      )}

      <div className="rounded-lg border border-line bg-card overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-line bg-card/50">
              <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                {t('tasksTableId')}
              </th>
              <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                {t('tasksTableTitle')}
              </th>
              <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                {t('tasksTableQuote')}
              </th>
              <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                {t('tasksTableStatus')}
              </th>
              <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                {t('tasksTablePriority')}
              </th>
              <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                {t('tasksTableDueDate')}
              </th>
              <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                {t('tasksTableActions')}
              </th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-line">
            {tasks.length ? (
              tasks.map((ta) => (
                <tr key={ta.id} className="hover:bg-card/50 transition">
                  <td className="px-4 py-3 text-ink font-mono text-xs">{ta.id.slice(-6)}</td>
                  <td className="px-4 py-3 text-ink">{ta.title}</td>
                  <td className="px-4 py-3 text-ink text-muted">{ta.quoteId || '-'}</td>
                  <td className="px-4 py-3">
                    <select
                      value={ta.status}
                      onChange={(e) => updateStatus(ta.id, e.target.value)}
                      className="flex h-8 w-full rounded-md border border-input bg-card px-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {['OPEN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'].map((s) => (
                        <option key={s} value={s}>
                          {t(STATUS_LABEL_KEY[s])}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-ink text-muted">
                    <Badge variant="outline" className="text-xs">
                      {t(PRIORITY_LABEL_KEY[ta.priority as keyof typeof PRIORITY_LABEL_KEY] || ta.priority)}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-ink text-muted">
                    {ta.dueDate ? new Date(ta.dueDate).toLocaleDateString() : '-'}
                  </td>
                  <td className="px-4 py-3">
                    {ta.status === 'COMPLETED' ? (
                      <Badge variant="default" className="text-xs">
                        {t('taskMarkComplete')}
                      </Badge>
                    ) : null}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-muted">
                  {t('tasksEmpty')}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
