'use client'

import { useEffect, useState } from 'react'
import { useLocale } from '@/hooks/useLocale'
import { Card, CardContent, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'

const STATUS_LABEL_KEY: Record<string, string> = {
  NEW: 'messagesStatusNew',
  READ: 'messagesStatusRead',
  REPLIED: 'messagesStatusReplied',
}
const STATUS_VARIANT: Record<string, string> = {
  NEW: 'outline',
  READ: 'default',
  REPLIED: 'success',
}

async function api(path: string, init?: RequestInit) {
  const res = await fetch(path, init)
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error || 'API error')
  }
  return res.json()
}

export default function AdminMessages() {
  const { t } = useLocale()
  const [messages, setMessages] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const data = await api('/api/admin/messages?limit=100')
        if (!cancelled) {
          setMessages(data.messages ?? [])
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

  const markStatus = async (id: string, status: string) => {
    try {
      await api(`/api/admin/messages/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      setMessages(messages.map((m) => (m.id === id ? { ...m, status } : m)))
    } catch (err: any) {
      setError(err.message || t('error'))
    }
  }

  const removeMessage = async (id: string) => {
    if (!window.confirm(t('messagesDeleteConfirm'))) return
    try {
      await api(`/api/admin/messages/${id}`, { method: 'DELETE' })
      setMessages(messages.filter((m) => m.id !== id))
    } catch (err: any) {
      setError(err.message || t('error'))
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink">{t('messagesTitle')}</h1>
          <p className="text-muted">{t('messagesSubtitle')}</p>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4 text-xs text-destructive">
          {error}
        </div>
      )}

      <Card>
        <CardTitle className="text-sm font-semibold text-muted mb-4">{t('messagesTableName')}</CardTitle>
        <CardContent>
          <div className="rounded-lg border border-line bg-card overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-line bg-card/50">
                  <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                    {t('messagesTableName')}
                  </th>
                  <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                    {t('messagesTablePhone')}
                  </th>
                  <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                    {t('messagesTableEmail')}
                  </th>
                  <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                    {t('messagesTableCity')}
                  </th>
                  <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                    {t('messagesTableMessage')}
                  </th>
                  <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                    {t('messagesTableStatus')}
                  </th>
                  <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                    {t('messagesTableCreated')}
                  </th>
                  <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                    {t('messagesTableActions')}
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-line">
                {messages.length ? (
                  messages.map((m) => (
                    <tr key={m.id} className="hover:bg-card/50 transition">
                      <td className="px-4 py-3 text-ink font-medium">{m.name}</td>
                      <td className="px-4 py-3 text-ink text-muted">{m.phone}</td>
                      <td className="px-4 py-3 text-ink text-muted">{m.email || '-'}</td>
                      <td className="px-4 py-3 text-ink text-muted">{m.city}</td>
                      <td className="px-4 py-3 text-ink text-muted line-clamp-1 max-w-xs">
                        {m.message}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={m.status}
                          onChange={(e) => markStatus(m.id, e.target.value)}
                          className="flex h-8 w-full rounded-md border border-input bg-card px-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {['NEW', 'READ', 'REPLIED'].map((s) => (
                            <option key={s} value={s}>
                              {t(STATUS_LABEL_KEY[s])}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3 text-ink text-muted">
                        {m.createdAt ? new Date(m.createdAt).toLocaleString() : '—'}
                      </td>
                      <td className="px-4 py-3">
                        <Button variant="destructive" size="sm" onClick={() => removeMessage(m.id)}>
                          {t('delete')}
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="px-4 py-8 text-center text-muted">
                      {t('messagesEmpty')}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
