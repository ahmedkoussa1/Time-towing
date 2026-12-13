'use client'

import { useState } from 'react'
import { useLocale } from '@/hooks/useLocale'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { TextArea } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'

export function ContactForm() {
  const { t } = useLocale()
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('submitting')
    const form = e.currentTarget as HTMLFormElement
    const formData = new FormData(form)

    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          phone: formData.get('phone'),
          email: formData.get('email'),
          message: formData.get('message'),
          city: formData.get('city') || 'Chicago',
        }),
      })
      if (!res.ok) throw new Error(t('common.submitError'))
      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4 p-6">
        <div className="sm:col-span-2 space-y-2">
          <label className="text-sm font-medium text-muted">{t('contact.name')}</label>
          <Input label={t('contact.name')} name="name" type="text" required />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted">{t('contact.phone')}</label>
          <Input label={t('contact.phone')} name="phone" type="tel" required />
        </div>
        <div className="sm:col-span-2 space-y-2">
          <label className="text-sm font-medium text-muted">{t('contact.email')}</label>
          <Input label={t('contact.email')} name="email" type="email" />
        </div>
        <div className="sm:col-span-2 space-y-2">
          <label className="text-sm font-medium text-muted">{t('contact.city')}</label>
          <Input label={t('contact.city')} name="city" type="text" defaultValue="Chicago" />
        </div>
        <div className="sm:col-span-2 space-y-2">
          <label className="text-sm font-medium text-muted">{t('contact.message')}</label>
          <TextArea label={t('contact.message')} name="message" rows={4} required />
        </div>
        <div className="sm:col-span-2">
          <Button type="submit" disabled={status === 'submitting'} className="w-full py-3">
            {status === 'submitting' ? t('common.send') : t('contact.submit')}
          </Button>
        </div>
        {status === 'success' && (
          <div className="sm:col-span-2 p-3 rounded-lg border border-success/20 bg-success/5 text-success">
            {t('contact.success')}
          </div>
        )}
        {status === 'error' && (
          <div className="sm:col-span-2 p-3 rounded-lg border border-destructive/20 bg-destructive/5 text-destructive">
            {t('common.submitError')}
          </div>
        )}
      </form>
    </Card>
  )
}
