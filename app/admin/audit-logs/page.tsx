'use client'

import { useEffect, useState } from 'react'
import { useLocale } from '@/hooks/useLocale'
import { Card, CardContent, CardTitle } from '@/components/ui/Card'

async function api(path: string, init?: RequestInit) {
  const res = await fetch(path, init)
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error || 'API error')
  }
  return res.json()
}

export default function AdminAuditLogs() {
  const { t } = useLocale()
  const [logs, setLogs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const data = await api('/api/admin/audit-logs?limit=200')
        if (!cancelled) {
          setLogs(data.logs ?? [])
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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">{t('auditTitle')}</h1>
        <p className="text-muted">{t('auditSubtitle')}</p>
      </div>

      <Card>
        <CardTitle className="text-sm font-semibold text-muted mb-4">{t('auditTitle')}</CardTitle>
        <CardContent>
          <div className="rounded-lg border border-line bg-card overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-line bg-card/50">
                  <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                    {t('auditTableUser')}
                  </th>
                  <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                    {t('auditTableAction')}
                  </th>
                  <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                    {t('auditTableEntity')}
                  </th>
                  <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                    {t('auditTableEntityId')}
                  </th>
                  <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                    {t('auditTableDetails')}
                  </th>
                  <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                    {t('auditTableCreated')}
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-line">
                {logs.length ? (
                  logs.map((l) => (
                    <tr key={l.id} className="hover:bg-card/50 transition">
                      <td className="px-4 py-3 text-ink text-muted">
                        {l.user?.fullName || l.user?.email || 'System'}
                      </td>
                      <td className="px-4 py-3 text-ink font-mono text-xs">{l.action}</td>
                      <td className="px-4 py-3 text-ink text-muted">{l.entity || '—'}</td>
                      <td className="px-4 py-3 text-ink text-muted text-xs">{l.entityId || '—'}</td>
                      <td className="px-4 py-3 text-ink text-muted">{l.details || '—'}</td>
                      <td className="px-4 py-3 text-ink text-muted">
                        {l.createdAt ? new Date(l.createdAt).toLocaleString() : '—'}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-muted">
                      {t('auditEmpty')}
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
