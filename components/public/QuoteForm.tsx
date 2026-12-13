'use client';

import { useState } from 'react';
import { useLocale } from '@/hooks/useLocale';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';

export interface QuoteFormProps {
  className?: string;
}

export function QuoteForm({ className }: QuoteFormProps) {
  const { t } = useLocale();
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('submitting');

    const form = e.currentTarget as HTMLFormElement;
    const formData = new FormData(form);

    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: formData.get('customerName'),
          customerPhone: formData.get('customerPhone'),
          customerEmail: formData.get('customerEmail'),
          pickupAddress: formData.get('pickupAddress'),
          zipCode: formData.get('zipCode'),
          vehicleYear: formData.get('vehicleYear'),
          vehicleMake: formData.get('vehicleMake'),
          vehicleModel: formData.get('vehicleModel'),
          vehicleVin: formData.get('vehicleVin'),
          serviceId: formData.get('serviceId'),
          notes: formData.get('notes'),
        }),
      });
      if (!res.ok) throw new Error(t('common.submitError'));
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <Card className={className}>
      <form action="/api/quotes" method="POST" onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4 p-6">
        <div className="sm:col-span-2 space-y-2">
          <label className="text-sm font-medium text-muted">{t('quote.name')}</label>
          <Input label={t('quote.name')} name="customerName" required />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted">{t('quote.phone')}</label>
          <Input label={t('quote.phone')} name="customerPhone" type="tel" required />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <label className="text-sm font-medium text-muted">{t('quote.email')}</label>
          <Input label={t('quote.email')} name="customerEmail" type="email" />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <label className="text-sm font-medium text-muted">{t('quote.address')}</label>
          <Input label={t('quote.address')} name="pickupAddress" type="text" required />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted">{t('quote.zip')}</label>
          <Input label={t('quote.zip')} name="zipCode" type="text" required />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted">{t('quote.year')}</label>
          <Input label={t('quote.year')} name="vehicleYear" type="text" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted">{t('quote.make')}</label>
          <Input label={t('quote.make')} name="vehicleMake" type="text" required />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <label className="text-sm font-medium text-muted">{t('quote.model')}</label>
          <Input label={t('quote.model')} name="vehicleModel" type="text" required />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <label className="text-sm font-medium text-muted">{t('quote.vin')}</label>
          <Input label={t('quote.vin')} name="vehicleVin" type="text" />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <label className="text-sm font-medium text-muted">{t('quote.service')}</label>
          <select
            name="serviceId"
            className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="">{t('quote.selecting')}</option>
            <option value="junk-removal">{t('services.junkCarRemoval')}</option>
            <option value="buy-used">{t('services.buyUsedCars')}</option>
            <option value="free-removal">{t('services.freeRemoval')}</option>
          </select>
        </div>
        <div className="space-y-2 sm:col-span-2">
          <label className="text-sm font-medium text-muted">{t('quote.notes')}</label>
          <textarea
            name="notes"
            rows={3}
            className="flex w-full rounded-md border border-input bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
        <div className="sm:col-span-2">
          <Button type="submit" disabled={status === 'submitting'} className="w-full py-3">
            {status === 'submitting' ? t('common.send') : t('quote.submit')}
          </Button>
        </div>
        {status === 'success' && (
          <div className="sm:col-span-2 p-3 rounded-lg border border-success/20 bg-success/5 text-success">
            {t('quote.success')}
          </div>
        )}
        {status === 'error' && (
          <div className="sm:col-span-2 p-3 rounded-lg border border-destructive/20 bg-destructive/5 text-destructive">
            {t('common.submitError')}
          </div>
        )}
      </form>
    </Card>
  );
}
