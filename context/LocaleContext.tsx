'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { Locale } from '@/lib/i18n';
import { locales, defaultLocale } from '@/lib/i18n';

interface LocaleContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  isReady: boolean;
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const stored = (localStorage.getItem('timetowing_locale') as Locale) || null;
    const resolved = stored && locales.includes(stored) ? stored : defaultLocale;
    setLocaleState(resolved);
    document.documentElement.lang = resolved;
    setIsReady(true);
  }, []);

  const setLocale = async (next: Locale) => {
    setLocaleState(next)
    try {
      await fetch('/api/locale', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ locale: next }),
      })
    } catch {
      // file cookie may fail offline; context still switched locally
    }
    if (typeof window !== 'undefined') {
      window.location.reload()
    }
  }

  if (!isReady) {
    return null;
  }

  return (
    <LocaleContext.Provider value={{ locale, setLocale, isReady }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return ctx;
}
