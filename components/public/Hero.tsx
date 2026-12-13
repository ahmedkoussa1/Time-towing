'use client';

'use client';

import { useLocale } from '@/hooks/useLocale';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Car, Truck, DollarSign, Clock, Phone, MapPin, CheckCircle2 } from 'lucide-react';

const SERVICES = [
  {
    key: 'services.junkCarRemoval',
    descKey: 'services.junkCarRemovalDesc',
    icon: Car,
  },
  {
    key: 'services.buyUsedCars',
    descKey: 'services.buyUsedCarsDesc',
    icon: DollarSign,
  },
  {
    key: 'services.freeRemoval',
    descKey: 'services.freeRemovalDesc',
    icon: Truck,
  },
  {
    key: 'services.instantCash',
    descKey: 'services.instantCashDesc',
    icon: Clock,
  },
];

export function Hero() {
  const { t } = useLocale();

  return (
    <section className="relative bg-bg overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-10" aria-hidden="true">
        <div className="w-72 h-72 bg-primary rounded-full blur-[120px] top-1/4 left-1/4" />
        <div className="w-64 h-64 bg-[#F59E0B]/20 rounded-full blur-[96px] bottom-1/3 right-1/5" />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 lg:py-24 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-line bg-card text-xs font-semibold text-primary mb-6">
          <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
          {t('common.send')}
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-ink leading-tight mb-6">
          {t('hero.title')}
        </h1>
        <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
          {t('hero.subtitle')}
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <a href="/quote">{t('hero.cta')}</a>
          </Button>
          <a
            href="tel:+13125550199"
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-lg border border-line bg-card text-ink font-semibold hover:bg-card/50 transition"
          >
            <PhoneIcon className="w-5 h-5" />
            {t('hero.call')}
          </a>
        </div>

        {/* ميزات تنافسية من المنافسين */}
        <div className="mt-16 grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          <div className="flex flex-col items-center gap-3 text-center p-4 rounded-lg bg-card border border-line hover:border-primary/30 transition">
            <CheckCircle2 className="w-6 h-6 text-success" />
            <span className="text-sm font-semibold text-ink">{t('features.freeTowing')}</span>
            <span className="text-xs text-muted">{t('features.freeTowingDesc')}</span>
          </div>
          <div className="flex flex-col items-center gap-3 text-center p-4 rounded-lg bg-card border border-line hover:border-primary/30 transition">
            <DollarSign className="w-6 h-6 text-primary" />
            <span className="text-sm font-semibold text-ink">{t('features.paidAtPickup')}</span>
            <span className="text-xs text-muted">{t('features.paidAtPickupDesc')}</span>
          </div>
          <div className="flex flex-col items-center gap-3 text-center p-4 rounded-lg bg-card border border-line hover:border-primary/30 transition">
            <Clock className="w-6 h-6 text-primary" />
            <span className="text-sm font-semibold text-ink">{t('features.openHours')}</span>
            <span className="text-xs text-muted">{t('features.openHoursDesc')}</span>
          </div>
          <div className="flex flex-col items-center gap-3 text-center p-4 rounded-lg bg-card border border-line hover:border-primary/30 transition">
            <CheckCircle2 className="w-6 h-6 text-success" />
            <span className="text-sm font-semibold text-ink">{t('features.noTitle')}</span>
            <span className="text-xs text-muted">{t('features.noTitleDesc')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceGrid() {
  const { t } = useLocale();

  return (
    <section id="services" className="py-16 bg-card">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-ink mb-3">{t('services.title')}</h2>
          <p className="text-muted">Everything you need to turn your junk car into cash.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((svc) => {
            const Icon = svc.icon;
            return (
              <Card key={svc.key} className="p-6 hover:border-primary transition">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-ink mb-2">{t(svc.key)}</h3>
                <p className="text-muted text-sm leading-relaxed">
                  {t(svc.descKey)}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function QuoteFormPreview() {
  const { t } = useLocale();

  return (
    <section className="py-16 bg-bg">
      <div className="max-w-3xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-ink mb-3">{t('quote.title')}</h2>
          <p className="text-muted">
            Fill out the form and we’ll get back to you with a free, no-obligation
            offer.
          </p>
        </div>
        <Card className="p-8 md:p-12">
          <form
            action="/api/quotes"
            method="POST"
            className="grid md:grid-cols-2 gap-6"
          >
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted">{t('quote.name')}</label>
              <input
                name="customerName"
                type="text"
                required
                className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted">{t('quote.phone')}</label>
              <input
                name="customerPhone"
                type="tel"
                required
                className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-muted">{t('quote.email')}</label>
              <input
                name="customerEmail"
                type="email"
                className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-muted">{t('quote.address')}</label>
              <input
                name="pickupAddress"
                type="text"
                required
                className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted">{t('quote.year')}</label>
              <input
                name="vehicleYear"
                type="text"
                className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted">{t('quote.make')}</label>
              <input
                name="vehicleMake"
                type="text"
                required
                className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-muted">{t('quote.model')}</label>
              <input
                name="vehicleModel"
                type="text"
                required
                className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            <div className="md:col-span-2">
              <Button type="submit" className="w-full py-3 text-lg">
                {t('quote.submit')}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </section>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 0 7H4.11a2 2 0 0 1-2 1.72v3" />
      <polyline points="22 12 18 12 15 21" />
    </svg>
  );
}

export { PhoneIcon };
