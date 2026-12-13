'use client'

import { useEffect, useState } from 'react'
import { useLocale } from '@/hooks/useLocale'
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

export default function EmployeeQuotes() {
  const { t } = useLocale()
  const [quotes, setQuotes] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const data = await api('/api/quotes?limit=100')
        if (!cancelled) {
          setQuotes(data.quotes ?? [])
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
        <h1 className="text-2xl font-bold text-ink">{t('quotesTitle')}</h1>
        <p className="text-muted">طلبات العرض المتاحة للتنفيذ.</p>
      </div>

      <div className="rounded-lg border border-line bg-card overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-line bg-card/50">
              <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                {t('quotesTableId')}
              </th>
              <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                {t('quotesTableCustomer')}
              </th>
              <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                {t('quotesTableVehicle')}
              </th>
              <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                {t('quotesTableAddress')}
              </th>
              <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                {t('quotesTablePrice')}
              </th>
              <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                {t('quotesTableStatus')}
              </th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-line">
            {quotes.length ? (
              quotes.map((q) => (
                <tr key={q.id} className="hover:bg-card/50 transition">
                  <td className="px-4 py-3 text-ink font-mono text-xs">{q.id.slice(-6)}</td>
                  <td className="px-4 py-3 text-ink">{q.customer?.name || '-'}</td>
                  <td className="px-4 py-3 text-ink text-muted">
                    {q.vehicleYear || ''} {q.vehicleMake || ''} {q.vehicleModel || ''}
                  </td>
                  <td className="px-4 py-3 text-ink text-muted">{q.pickupAddress}</td>
                  <td className="px-4 py-3 text-ink">
                    ${Number(q.estimatedPrice || 0).toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={(STATUS_VARIANT[q.status] || 'outline') as 'default' | 'secondary' | 'destructive' | 'outline'} className="text-xs">
                      {t(STATUS_LABEL_KEY[q.status] || q.status)}
                    </Badge>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted">
                  {t('quotesEmpty')}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
