import Link from 'next/link';
import { Card } from '@/components/ui/Card';

const SERVICES = [
  {
    title: 'Junk Car Removal',
    description:
      'We tow away damaged, wrecked, and non-running vehicles for free. No matter the condition, we’ll take it off your hands.',
    icon: '🚗',
  },
  {
    title: 'Buy Used Cars',
    description:
      'Instant cash offers for used cars in any condition. Running or not, we pay fair market value and handle all the paperwork.',
    icon: '💵',
  },
  {
    title: 'Free Car Removal',
    description:
      'No hidden fees. Free towing from anywhere in Chicago and surrounding suburbs. We come to you.',
    icon: '🆓',
  },
  {
    title: 'Instant Cash Payment',
    description:
      'Get paid on the spot when we pick up your vehicle. No waiting, no checks — cash in hand the same day.',
    icon: '⚡',
  },
];

export const metadata = {
  title: 'Our Services | Time Towing',
  description:
    'Junk car removal, used car buying, free car removal, and instant cash payment in Chicago and suburbs. Time Towing.',
};

export default function ServicesPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 lg:py-20">
      <div className="text-center mb-16">
        <h1 className="text-3xl md:text-5xl font-bold text-ink mb-4">
          Our Services
        </h1>
        <p className="text-muted max-w-2xl mx-auto text-lg">
          Everything you need to turn your junk car into cash — fast, free, and
          hassle-free across Chicago and its suburbs.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SERVICES.map((svc) => (
          <Card key={svc.title} className="p-8 flex flex-col h-full hover:border-primary transition group">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition">
              {svc.icon}
            </div>
            <h3 className="text-xl font-bold text-ink mb-3">{svc.title}</h3>
            <p className="text-muted text-sm leading-relaxed flex-1 mb-6">
              {svc.description}
            </p>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition"
            >
              Get Quote <span aria-hidden="true">→</span>
            </Link>
          </Card>
        ))}
      </div>

      <div className="mt-16 p-8 rounded-xl bg-primary text-bg text-center">
        <h2 className="text-2xl font-bold mb-4">Ready to sell your car?</h2>
        <p className="text-bg/90 mb-6">
          Get your free quote in under 60 seconds. Free towing included.
        </p>
        <Link
          href="/quote"
          className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-bg text-primary font-bold shadow-lg shadow-primary/30 hover:bg-card transition"
        >
          Get Your Free Quote
        </Link>
      </div>
    </div>
  );
}
