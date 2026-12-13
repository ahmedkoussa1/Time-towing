import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import { defaultLocale, locales, t, type Locale } from '@/lib/i18n'
import { LocaleProvider } from '@/context/LocaleContext'

export const dynamic = 'force-dynamic'

async function resolveLocale(): Promise<Locale> {
  const cookieStore = await cookies()
  const raw = cookieStore.get('locale')?.value
  return locales.includes(raw as Locale) ? (raw as Locale) : defaultLocale
}

export async function metadata(): Promise<Metadata> {
  const locale = await resolveLocale()
  const isEs = locale === 'es'

  return {
    title: {
      template: isEs ? '%s | Time Towing' : '%s | Time Towing',
      default: isEs
        ? 'Time Towing — Efectivo por Autos Chatarra en Chicago'
        : 'Time Towing — Cash for Junk Cars in Chicago',
    },
    description: isEs
      ? 'Compramos autos chatarra en Chicago y suburbios. Grúa gratuita, cotizaciones al instante y servicio el mismo día. +1-312-555-0199'
      : 'Cash for junk cars in Chicago and suburbs. Free towing, instant quotes, same-day service. +1-312-555-0199',
    keywords: isEs
      ? 'autos chatarra Chicago, grúa Chicago, venta de autos chatarra, remoción de vehículos, Chicago IL'
      : 'junk car removal Chicago, cash for cars Chicago, tow truck Chicago, scrap car removal, Chicago IL',
    authors: [{ name: 'Time Towing' }],
    creator: 'Time Towing',
    publisher: 'Time Towing',
    robots: 'index, follow',
    openGraph: {
      siteName: 'Time Towing',
      title: isEs
        ? 'Time Towing — Efectivo por Autos Chatarra en Chicago'
        : 'Time Towing — Cash for Junk Cars in Chicago',
      description: isEs
        ? 'Compramos autos chatarra en Chicago y suburbios. Grúa gratuita y pago en efectivo inmediato.'
        : 'Cash for junk cars in Chicago and suburbs. Free towing and instant cash payment.',
      type: 'website',
      locale: isEs ? 'es_US' : 'en_US',
      url: 'https://timetowing.com',
    },
    twitter: {
      card: 'summary_large_image',
      site: '@timetowing',
      creator: '@timetowing',
    },
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = resolveLocale()
  return (
    <html lang={await resolveLocale()} dir="ltr">
      <body>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  )
}
