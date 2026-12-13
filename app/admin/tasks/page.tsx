'use client'

import { useEffect, useState } from 'react'
import { useLocale } from '@/hooks/useLocale'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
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
}
const STATUS_VARIANT: Record<string, string> = {
  OPEN: 'outline',
  IN_PROGRESS: 'default',
  COMPLETED: 'success',
  CANCELLED: 'destructive',
}

async function api(path: string, init?: RequestInit) {
  const res = await fetch(path, init)
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error || 'API error')
  }
  return res.json()
}

export default function AdminTasks() {
  const { t } = useLocale()
  const [tasks, setTasks] = useState<any[]>([])
  const [employees, setEmployees] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    title: '',
    description: '',
    employeeId: '',
    quoteId: '',
    status: 'OPEN',
    priority: 'MEDIUM',
    dueDate: '',
  })
  const [createError, setCreateError] = useState('')

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const [tData, eData] = await Promise.all([
          api('/api/admin/tasks?limit=100'),
          api('/api/admin/employees?limit=100'),
        ])
        if (!cancelled) {
          setTasks(tData.tasks ?? [])
          setEmployees(eData.employees ?? [])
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

  const updateTask = async (id: string, patch: any) => {
    try {
      await api(`/api/tasks/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      })
      setTasks(tasks.map((ta) => (ta.id === id ? { ...ta, ...patch } : ta)))
    } catch (err: any) {
      setError(err.message || t('error'))
    }
  }

  const deleteTask = async (id: string) => {
    if (!window.confirm(t('tasksDeleteConfirm'))) return
    try {
      await api(`/api/tasks/${id}`, { method: 'DELETE' })
      setTasks(tasks.filter((ta) => ta.id !== id))
    } catch {
      // DELETE not implemented on /api/tasks/[id]; reload instead
      location.reload()
    }
  }

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    setCreateError('')
    try {
      await api('/api/admin/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          quoteId: form.quoteId || undefined,
          dueDate: form.dueDate || undefined,
        }),
      })
      const data = await api('/api/admin/tasks?limit=100')
      setTasks(data.tasks ?? [])
      setForm({ title: '', description: '', employeeId: '', quoteId: '', status: 'OPEN', priority: 'MEDIUM', dueDate: '' })
    } catch (err: any) {
      setCreateError(err.message || t('error'))
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink">{t('tasksTitle')}</h1>
          <p className="text-muted">{t('tasksSubtitle')}</p>
        </div>
        <Button onClick={(el) => (el.currentTarget as HTMLElement).scrollIntoView()} className="w-auto">
          {t('tasksCreateTitle')}
        </Button>
      </div>

      {error && (
        <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4 text-xs text-destructive">
          {error}
        </div>
      )}

      <Card className="p-6 mb-4">
        <CardTitle className="text-sm font-semibold text-muted mb-4">{t('tasksCreateTitle')}</CardTitle>
        <form onSubmit={handleCreate} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div className="sm:col-span-2 lg:col-span-2 space-y-2">
            <label className="text-xs font-medium text-muted">{t('tasksCreateTitleLabel')}</label>
            <Input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>
          <div className="sm:col-span-2 lg:col-span-2 space-y-2">
            <label className="text-xs font-medium text-muted">{t('tasksCreateDescriptionLabel')}</label>
            <Input
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted">{t('tasksCreateEmployeeLabel')}</label>
            <select
              value={form.employeeId}
              onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
              className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="">{t('selectEmployee') || 'Select employee'}</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.fullName || emp.email}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted">{t('tasksCreateQuoteLabel')}</label>
            <input
              value={form.quoteId}
              onChange={(e) => setForm({ ...form, quoteId: e.target.value })}
              className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              placeholder="Quote ID (optional)"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted">{t('tasksCreateStatusLabel')}</label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {['OPEN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'].map((s) => (
                <option key={s} value={s}>
                  {t(STATUS_LABEL_KEY[s])}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted">{t('tasksCreatePriorityLabel')}</label>
            <select
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
              className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {['LOW', 'MEDIUM', 'HIGH', 'URGENT'].map((p) => (
                <option key={p} value={p}>
                  {t(PRIORITY_LABEL_KEY[p])}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted">{t('tasksCreateDueDateLabel')}</label>
            <Input value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} type="datetime-local" />
          </div>
          <div className="sm:col-span-2 lg:col-span-2 flex items-end">
            <Button type="submit" className="w-full">
              {t('tasksCreateSubmit')}
            </Button>
          </div>
          {createError && (
            <div className="sm:col-span-2 lg:col-span-2 text-xs text-destructive">{createError}</div>
          )}
        </form>
      </Card>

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
                {t('tasksTableEmployee')}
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
                  <td className="px-4 py-3 text-ink text-muted">
                    {ta.employee?.fullName || ta.employeeId || '-'}
                  </td>
                  <td className="px-4 py-3 text-ink text-muted">{ta.quoteId || '-'}</td>
                  <td className="px-4 py-3">
                    <select
                      value={ta.status}
                      onChange={(e) => updateTask(ta.id, { status: e.target.value })}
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
                      {t(PRIORITY_LABEL_KEY[ta.priority] || ta.priority)}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-ink text-muted">
                    {ta.dueDate ? new Date(ta.dueDate).toLocaleDateString() : '-'}
                  </td>
                  <td className="px-4 py-3">
                    <Button variant="destructive" size="sm" onClick={() => deleteTask(ta.id)}>
                      {t('delete')}
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="px-4 py-8 text-center text-muted">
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
