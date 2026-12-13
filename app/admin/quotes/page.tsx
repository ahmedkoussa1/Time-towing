'use client'

import { useEffect, useState, useRef } from 'react'
import { useLocale } from '@/hooks/useLocale'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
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
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error || 'API error')
  }
  return res.json()
}

function statusKeyToDict(status: string): string {
  return STATUS_LABEL_KEY[status] || status
}

export default function AdminQuotes() {
  const { t } = useLocale()
  const [quotes, setQuotes] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // create form state
  const [creating, setCreating] = useState(false)
  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    vehicleYear: '',
    vehicleMake: '',
    vehicleModel: '',
    vehicleVin: '',
    pickupAddress: '',
    city: 'Chicago',
    state: 'IL',
    zipCode: '',
    serviceId: '',
    notes: '',
  })
  const [createError, setCreateError] = useState('')

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const data = await api('/api/admin/quotes?limit=100')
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

  const deleteQuote = async (id: string) => {
    if (!window.confirm(t('quotesDeleteConfirm'))) return
    try {
      await api(`/api/quotes/${id}`, { method: 'DELETE' })
      setQuotes(quotes.filter((q) => q.id !== id))
    } catch (err: any) {
      setError(err.message || t('error'))
    }
  }

  const updateStatus = async (id: string, status: string) => {
    try {
      await api(`/api/quotes/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      setQuotes(quotes.map((q) => (q.id === id ? { ...q, status } : q)))
    } catch (err: any) {
      setError(err.message || t('error'))
    }
  }

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    setCreateError('')
    try {
      await api('/api/admin/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          vehicleYear: form.vehicleYear || undefined,
          vehicleVin: form.vehicleVin || undefined,
          serviceId: form.serviceId || undefined,
          notes: form.notes || undefined,
        }),
      })
      setCreating(false)
      setForm({
        customerName: '',
        customerPhone: '',
        customerEmail: '',
        vehicleYear: '',
        vehicleMake: '',
        vehicleModel: '',
        vehicleVin: '',
        pickupAddress: '',
        city: 'Chicago',
        state: 'IL',
        zipCode: '',
        serviceId: '',
        notes: '',
      })
      // refresh list
      const data = await api('/api/admin/quotes?limit=100')
      setQuotes(data.quotes ?? [])
    } catch (err: any) {
      setCreateError(err.message || t('error'))
    }
  }

  const services = [
    { id: 'junk-removal', name: t('services.junkCarRemoval') },
    { id: 'buy-used', name: t('services.buyUsedCars') },
    { id: 'free-removal', name: t('services.freeRemoval') },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink">{t('quotesTitle')}</h1>
          <p className="text-muted">{t('quotesSubtitle')}</p>
        </div>
        <div className="flex gap-3">
          <Button onClick={() => setCreating(!creating)} className="w-auto">
            {t('quotesCreateTitle')}
          </Button>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4 text-xs text-destructive">
          {error}
        </div>
      )}

      <Card className="p-6">
        <CardTitle className="text-sm font-semibold text-muted mb-4">{t('quotesCreateTitle')}</CardTitle>
        <form onSubmit={handleCreate} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="sm:col-span-2 lg:col-span-2 space-y-2">
            <label className="text-xs font-medium text-muted">{t('quotesCreateCustomer')}</label>
            <Input
              value={form.customerName}
              onChange={(e) => setForm({ ...form, customerName: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted">{t('quote.phone')}</label>
            <Input
              value={form.customerPhone}
              onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
              required
            />
          </div>
          <div className="sm:col-span-2 lg:col-span-2 space-y-2">
            <label className="text-xs font-medium text-muted">{t('quote.email')}</label>
            <Input
              value={form.customerEmail}
              onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted">{t('quotesCreateVehicle')}</label>
            <Input
              value={`${form.vehicleYear} ${form.vehicleMake} ${form.vehicleModel}`.trim()}
              onChange={(e) => {
                const [y, ...rest] = e.target.value.split(' ')
                setForm({ ...form, vehicleYear: y, vehicleMake: rest[0] || '', vehicleModel: rest[1] || '' })
              }}
              placeholder="2015 Ford F-150"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted">{t('quotesCreateAddress')}</label>
            <Input
              value={form.pickupAddress}
              onChange={(e) => setForm({ ...form, pickupAddress: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted">{t('quotesCreatePrice')}</label>
            <Input
              value={form.zipCode}
              onChange={(e) => setForm({ ...form, zipCode: e.target.value })}
              placeholder="0"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted">{t('quotesCreateNotes')}</label>
            <Input
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2 lg:col-span-2 flex items-end">
            <Button type="submit" disabled={creating} className="w-full">
              {creating ? t('common.send') : t('quotesCreateSubmit')}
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
                {t('quotesTableService')}
              </th>
              <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                {t('quotesTablePrice')}
              </th>
              <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                {t('quotesTableStatus')}
              </th>
              <th className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                {t('quotesTableActions')}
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
                  <td className="px-4 py-3 text-ink text-muted">{q.service?.name || '-'}</td>
                  <td className="px-4 py-3 text-ink">
                    ${Number(q.estimatedPrice || 0).toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={q.status}
                      onChange={(e) => updateStatus(q.id, e.target.value)}
                      className="flex h-8 w-full rounded-md border border-input bg-card px-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {['PENDING', 'ACCEPTED', 'REJECTED', 'COMPLETED', 'CANCELLED'].map((s) => (
                        <option key={s} value={s}>
                          {t(statusKeyToDict(s))}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-ink text-muted">{new Date(q.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => deleteQuote(q.id)}
                    >
                      {t('delete')}
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="px-4 py-8 text-center text-muted">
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
