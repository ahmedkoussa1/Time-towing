import type { Metadata, Viewport } from 'next';
import { defaultLocale } from '@/lib/i18n';
import { LocaleProvider } from '@/context/LocaleContext';
import { Header } from '@/components/public/Header';
import { Footer } from '@/components/public/Footer';

export const metadata: Metadata = {
  title: {
    template: '%s | Time Towing',
    default: 'Cash for Junk Cars in Chicago | Time Towing',
  },
  description:
    'Time Towing pays cash for junk cars in Chicago and suburbs. Free towing, instant cash payment, and free car removal. Get a free quote today.',
  keywords: [
    'cash for junk cars chicago',
    'junk car removal chicago',
    'sell junk car chicago',
    'free car removal chicago',
    'time towing',
  ],
  authors: [{ name: 'Time Towing' }],
  creator: 'Time Towing',
  publisher: 'Time Towing',
  formatDetection: {
    email: false,
    address: false,
    telephone: true,
  },
  openGraph: {
    title: 'Cash for Junk Cars in Chicago | Time Towing',
    description:
      'Time Towing pays cash for junk cars in Chicago and suburbs. Free towing and instant cash payment.',
    url: 'https://timetowing.com',
    siteName: 'Time Towing',
    locale: 'en_US',
    alternateLocale: ['es_ES'],
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Time Towing - Cash for Junk Cars in Chicago',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cash for Junk Cars in Chicago | Time Towing',
    description:
      'Time Towing pays cash for junk cars in Chicago and suburbs. Free towing and instant cash payment.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0E0F1A',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang={defaultLocale} dir="ltr" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="canonical"
          href="https://timetowing.com/"
        />
        <link
          rel="alternate"
          hrefLang="en"
          href="https://timetowing.com/"
        />
        <link
          rel="alternate"
          hrefLang="es"
          href="https://timetowing.com/es"
        />
        {/* JSON-LD LocalBusiness schema.org */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              '@id': 'https://timetowing.com/#business',
              name: 'Time Towing',
              image: 'https://timetowing.com/og-image.jpg',
              telephone: '+1-312-555-0199',
              priceRange: '$',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Chicago',
                addressLocality: 'Chicago',
                addressRegion: 'IL',
                addressCountry: 'US',
              },
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.8',
                reviewCount: '124',
              },
              areaServed: [
                'Chicago, IL',
                'Cicero, IL',
                'Oak Park, IL',
                'Evanston, IL',
                'Schaumburg, IL',
                'Naperville, IL',
              ],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Services',
                itemListElement: [
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Junk Car Removal',
                    },
                  },
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Buy Used Cars',
                    },
                  },
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Free Car Removal',
                    },
                  },
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Instant Cash Payment',
                    },
                  },
                ],
              },
            }),
          }}
        />
      </head>
      <body className="bg-bg text-ink antialiased min-h-screen flex flex-col">
        <LocaleProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
