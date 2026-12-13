'use client'

import { useEffect, useState } from 'react'
import { useLocale } from '@/hooks/useLocale'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardContent, CardTitle } from '@/components/ui/Card'

async function api(path: string, init?: RequestInit) {
  const res = await fetch(path, init)
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error || 'API error')
  }
  return res.json()
}

export default function AdminSettings() {
  const { t } = useLocale()
  const [settings, setSettings] = useState<{ key: string; value: string }[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const data = await api('/api/admin/settings')
        if (!cancelled) {
          setSettings(data.settings ?? [])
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

  const updateSetting = async (key: string, value: string) => {
    try {
      await api('/api/admin/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, value }),
      })
      setSettings(settings.map((s) => (s.key === key ? { ...s, value } : s)))
      setSaved(true)
      setTimeout(() => setSaved(false), 1500)
    } catch (err: any) {
      setError(err.message || t('error'))
    }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-ink">{t('settingsTitle')}</h1>
        <p className="text-muted">{t('settingsSubtitle')}</p>
      </div>

      {error && (
        <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4 text-xs text-destructive">
          {error}
        </div>
      )}
      {saved && (
        <div className="rounded-lg border border-success/20 bg-success/5 p-4 text-xs text-success">
          {t('settingsUpdateSuccess')}
        </div>
      )}

      <Card>
        <CardTitle className="text-sm font-semibold text-muted mb-4">{t('settings')}</CardTitle>
        <CardContent>
          <div className="space-y-3">
            {settings.length ? (
              settings.map((s) => (
                <div key={s.key} className="flex items-center gap-3 border-b border-line/50 pb-3 last:border-0">
                  <span className="w-48 text-xs font-medium text-muted">{s.key}</span>
                  <Input
                    value={s.value}
                    onChange={(e) => {
                      const val = e.target.value
                      setSettings(settings.map((x) => (x.key === s.key ? { ...x, value: val } : x)))
                    }}
                  />
                  <Button
                    size="sm"
                    onClick={() => updateSetting(s.key, s.value)}
                  >
                    {t('save')}
                  </Button>
                </div>
              ))
            ) : (
              <p className="text-xs text-muted">No settings found.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
