'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale } from '@/hooks/useLocale';
import { Button } from '@/components/ui/Button';
import { Phone, Mail, MapPin, ChevronRight } from 'lucide-react';

const NAV_ITEMS = [
  { key: 'nav.home', href: '/' },
  { key: 'nav.services', href: '/services' },
  { key: 'nav.faq', href: '/faq' },
  { key: 'nav.pricing', href: '#services' },
  { key: 'nav.about', href: '/about' },
  { key: 'nav.contact', href: '/contact' },
  { key: 'nav.areas', href: '/service-areas/chicago' },
];

export function Header() {
  const { t, locale, setLocale } = useLocale();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur-md">
      <div className="flex items-center justify-between px-4 py-3 lg:px-8 lg:py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center font-bold text-bg text-lg shadow-lg shadow-primary/20">
            TT
          </div>
          <div>
            <span className="text-xl font-bold text-ink tracking-tight">
              Time Towing
            </span>
            <span className="text-xs text-muted uppercase tracking-wider">
              cash for junk cars
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-primary'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {t(item.key)}
              </Link>
            );
          })}
          <Link
            href="/quote"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-bg font-semibold shadow-lg shadow-primary/25 hover:bg-primary-dark transition"
          >
            {t('nav.quote')} <ChevronRight size={16} />
          </Link>
        </nav>

        {/* Actions: phone + locale + mobile menu */}
        <div className="flex items-center gap-3 lg:gap-4">
          <a
            href="tel:+13125550199"
            className="hidden lg:flex items-center gap-2 px-4 py-2.5 rounded-lg border border-line bg-card text-ink text-sm font-medium hover:bg-card/50 transition"
          >
            <Phone size={18} />
            <span>+1-312-555-0199</span>
          </a>

          <button
            onClick={() =>
              setLocale(locale === 'en' ? 'es' : 'en')
            }
            className="rounded-lg p-2 text-muted hover:text-ink hover:bg-accent/10 transition"
            title="Change language"
            aria-label={t('common.send')}
          >
            {locale === 'en' ? 'ES' : 'EN'}
          </button>

          <button
            className="lg:hidden rounded-lg p-2 text-muted hover:text-ink hover:bg-accent/10 transition"
            aria-label="Open menu"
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
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

export function ContactBar() {
  return (
    <div className="bg-card border border-line rounded-lg p-4 lg:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
          <Phone className="w-5 h-5" />
        </div>
        <div>
          <p className="text-sm text-muted">Call us directly</p>
          <a
            href="tel:+13125550199"
            className="text-lg font-bold text-ink hover:text-primary transition"
          >
            +1-312-555-0199
          </a>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
          <Mail className="w-5 h-5" />
        </div>
        <div>
          <p className="text-sm text-muted">Email us</p>
          <a href="mailto:info@timetowing.com" className="text-lg font-bold text-ink hover:text-primary transition">
            info@timetowing.com
          </a>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
          <MapPin className="w-5 h-5" />
        </div>
        <div>
          <p className="text-sm text-muted">Location</p>
          <p className="text-lg font-bold text-ink">Chicago, IL, USA</p>
        </div>
      </div>
    </div>
  );
}
