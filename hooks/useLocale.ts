'use client';

import { useContext } from 'react';
import { useLocale as useLocaleCtx } from '@/context/LocaleContext';
import { t, defaultLocale, type Locale } from '@/lib/i18n';

export function useLocale() {
  const { locale, setLocale, isReady } = useLocaleCtx();

  const T = (key: string): string => {
    return t(locale ?? defaultLocale, key);
  };

  return {
    locale: locale ?? defaultLocale,
    setLocale,
    isReady,
    t: T,
    locales: ['en', 'es'] as Locale[],
    isSpanish: locale === 'es',
  };
}
