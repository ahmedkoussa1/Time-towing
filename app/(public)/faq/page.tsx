import Link from 'next/link';
import { useLocale } from '@/hooks/useLocale';
import { Button } from '@/components/ui/Button';
import { ChevronDown, Phone, MapPin, Mail, Clock, FileText } from 'lucide-react';

const FAQS = [
  {
    q: 'faq.q1',
    a: 'faq.a1',
  },
  {
    q: 'faq.q2',
    a: 'faq.a2',
  },
  {
    q: 'faq.q3',
    a: 'faq.a3',
  },
  {
    q: 'faq.q4',
    a: 'faq.a4',
  },
  {
    q: 'faq.q5',
    a: 'faq.a5',
  },
  {
    q: 'faq.q6',
    a: 'faq.a6',
  },
  {
    q: 'faq.q7',
    a: 'faq.a7',
  },
];

export default function FAQPage() {
  const { t } = useLocale();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-bg text-ink">
      <nav className="bg-card border-b border-line sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
              <span className="text-bg">TT</span> Time Towing
            </Link>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted">
              <Link href="/" className="hover:text-primary transition">
                {t('nav.home')}
              </Link>
              <Link href="/services" className="hover:text-primary transition">
                {t('nav.services')}
              </Link>
              <Link href="/quote" className="hover:text-primary transition">
                {t('nav.quote')}
              </Link>
              <Link href="/contact" className="hover:text-primary transition">
                {t('nav.contact')}
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="py-16 bg-card">
        <div className="max-w-3xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-ink mb-4">
              {t('faq.title')}
            </h1>
            <p className="text-muted">{t('faq.subtitle')}</p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="border border-line rounded-lg overflow-hidden bg-card transition"
                >
                  <button
                    onClick={() =>
                      setOpenIndex(openIndex === index ? null : index)
                    }
                    className="flex w-full items-center justify-between p-4 text-left text-ink font-medium hover:bg-bg/50 transition"
                  >
                    <span className="flex-1">{t(faq.q)}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-muted transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-line p-4 text-muted leading-relaxed">
                      {t(faq.a)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-16 pt-8 border-t border-line text-center">
            <p className="text-muted mb-6">
              {t('faq.stillHave')}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild className="px-8 py-3">
                <a href="/quote">{t('faq.getQuote')}</a>
              </Button>
              <a
                href="tel:+13125550199"
                className="flex items-center gap-2 px-8 py-3 rounded-lg border border-line bg-card text-ink font-semibold hover:bg-card/50 transition"
              >
                <Phone className="w-5 h-5" />
                {t('faq.callNow')}
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-line bg-card py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-muted">
            {t('footer.copyright')}
          </p>
        </div>
      </footer>
    </div>
  );
}

import { useState } from 'react';
