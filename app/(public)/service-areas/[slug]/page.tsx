import Link from 'next/link';
import { useLocale } from '@/hooks/useLocale';
import { MapPin, Phone, Truck, DollarSign, Clock, CheckCircle2 } from 'lucide-react';

const AREA_DATA: Record<string, {
  name: string;
  zipCodes: string[];
  description: string;
}> = {
  chicago: {
    name: 'Chicago',
    zipCodes: ['60601', '60602', '60603', '60604', '60605', '60606', '60607', '60608', '60609', '60610'],
    description: 'We serve all Chicago neighborhoods including the North Side, South Side, West Side, and downtown.',
  },
  orlandPark: {
    name: 'Orland Park',
    zipCodes: ['60462', '60467'],
    description: 'Junk car removal and cash for cars in Orland Park and surrounding southwest suburbs.',
  },
  tinleyPark: {
    name: 'Tinley Park',
    zipCodes: ['60477', '60487'],
    description: 'Cash for junk cars and free towing in Tinley Park, Illinois.',
  },
  naperville: {
    name: 'Naperville',
    zipCodes: ['60540', '60563', '60564', '60565'],
    description: 'We buy junk cars in Naperville and western suburbs with same-day pickup.',
  },
  elgin: {
    name: 'Elgin',
    zipCodes: ['60120', '60123', '60124'],
    description: 'Junk car buyers serving Elgin and the northwest suburbs of Chicago.',
  },
  aurora: {
    name: 'Aurora',
    zipCodes: ['60502', '60503', '60504', '60505', '60506'],
    description: 'Cash for junk cars and free removal in Aurora, Illinois.',
  },
};

export default function ServiceAreaPage({ params }: { params: { slug: string } }) {
  const { t } = useLocale();
  const slug = params.slug;
  const area = AREA_DATA[slug];

  if (!area) {
    return (
      <div className="min-h-screen bg-bg text-ink flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-ink mb-4">Area Not Found</h1>
          <Link href="/" className="text-primary hover:underline">Back to Home</Link>
        </div>
      </div>
    );
  }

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
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="mb-12">
            <nav className="flex items-center gap-2 text-sm text-muted mb-6">
              <Link href="/" className="hover:text-primary transition">
                {t('nav.home')}
              </Link>
              <span className="text-muted">/</span>
              <Link href="/services" className="hover:text-primary transition">
                {t('nav.services')}
              </Link>
              <span className="text-muted">/</span>
              <span className="text-ink">{area.name}</span>
            </nav>
            <h1 className="text-3xl md:text-5xl font-bold text-ink mb-4">
              Cash for Junk Cars in {area.name}, IL
            </h1>
            <p className="text-muted text-lg">
              {area.description}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-bg border border-line rounded-lg p-6">
                <h2 className="text-xl font-bold text-ink mb-4">How It Works in {area.name}</h2>
                <ol className="space-y-4 text-muted leading-relaxed">
                  <li className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary text-bg flex items-center justify-center text-sm font-bold">1</span>
                    <span>Call us or fill out the form with your vehicle details.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary text-bg flex items-center justify-center text-sm font-bold">2</span>
                    <span>Get your free cash offer — no obligation.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary text-bg flex items-center justify-center text-sm font-bold">3</span>
                    <span>We pick up your car in {area.name} and pay you on the spot.</span>
                  </li>
                </ol>
              </div>

              <div className="bg-card border border-line rounded-lg p-6">
                <h2 className="text-xl font-bold text-ink mb-4">ZIP Codes We Serve in {area.name}</h2>
                <div className="flex flex-wrap gap-2">
                  {area.zipCodes.map(zip => (
                    <span key={zip} className="px-3 py-1 rounded-md bg-bg/50 border border-line text-sm text-muted">
                      {zip}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-bg border border-line rounded-lg p-6">
                <h2 className="text-xl font-bold text-ink mb-4">Contact Us</h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted">Phone</p>
                      <a href="tel:+13125550199" className="text-lg font-bold text-ink hover:text-primary transition">
                        +1-312-555-0199
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted">Service Area</p>
                      <p className="text-lg font-bold text-ink">{area.name}, IL, USA</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted">Hours</p>
                      <p className="text-lg font-bold text-ink">7 AM – 10 PM, Daily</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card border border-line rounded-lg p-6 md:p-8">
              <h2 className="text-xl font-bold text-ink mb-6">Get Your Free Quote in {area.name}</h2>
              <form action="/api/quotes" method="POST" className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2 space-y-2">
                  <label className="text-sm font-medium text-muted">{t('quote.name')}</label>
                  <input name="customerName" type="text" required className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted">{t('quote.phone')}</label>
                  <input name="customerPhone" type="tel" required className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                </div>
                <div className="sm:col-span-2 space-y-2">
                  <label className="text-sm font-medium text-muted">{t('quote.email')}</label>
                  <input name="customerEmail" type="email" className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                </div>
                <div className="sm:col-span-2 space-y-2">
                  <label className="text-sm font-medium text-muted">{t('quote.address')}</label>
                  <input name="pickupAddress" type="text" required className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted">{t('quote.year')}</label>
                  <input name="vehicleYear" type="text" className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted">{t('quote.make')}</label>
                  <input name="vehicleMake" type="text" required className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                </div>
                <div className="sm:col-span-2 space-y-2">
                  <label className="text-sm font-medium text-muted">{t('quote.model')}</label>
                  <input name="vehicleModel" type="text" required className="flex h-10 w-full rounded-md border border-input bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                </div>
                <div className="sm:col-span-2">
                  <button type="submit" className="w-full py-3 rounded-lg bg-primary text-bg font-semibold hover:bg-primary-dark transition">
                    {t('quote.submit')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-line bg-card py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-muted">{t('footer.copyright')}</p>
        </div>
      </footer>
    </div>
  );
}
