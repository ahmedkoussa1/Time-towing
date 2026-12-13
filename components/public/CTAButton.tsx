'use client';

import { useLocale } from '@/hooks/useLocale';
import { Button } from '@/components/ui/Button';

export function CTAButton() {
  const { t } = useLocale();

  return (
    <section className="py-16 bg-primary">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-bg mb-3">{t('cta.title')}</h2>
        <p className="text-bg/90 text-lg mb-8">{t('cta.subtitle')}</p>
        <a
          href="tel:+13125550199"
          className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-bg text-primary font-bold shadow-lg shadow-primary/30 hover:bg-card transition"
        >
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
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 0 7H4.11a2 2 0 0 1-2 1.72v3" />
            <polyline points="22 12 18 12 15 21" />
          </svg>
          {t('cta.button')}
        </a>
      </div>
    </section>
  );
}
