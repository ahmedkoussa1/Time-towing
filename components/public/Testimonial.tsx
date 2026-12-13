'use client';

import { useLocale } from '@/hooks/useLocale';
import { Card } from '@/components/ui/Card';

interface Testimonial {
  name: string;
  location: string;
  text: string;
  stars: number;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: 'James M.',
    location: 'Chicago, IL',
    text: 'Fast, professional, and paid me cash on the spot. Highly recommend Time Towing.',
    stars: 5,
  },
  {
    name: 'Maria G.',
    location: 'Cicero, IL',
    text: 'They removed my old car for free and gave me a fair offer. Great service.',
    stars: 5,
  },
  {
    name: 'David R.',
    location: 'Oak Park, IL',
    text: 'Easy process from quote to pickup. Definitely the best cash for junk cars in Chicago.',
    stars: 4,
  },
];

export function Testimonials() {
  const { t } = useLocale();

  return (
    <section className="py-16 bg-card">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-ink mb-3">{t('testimonials.title')}</h2>
          <p className="text-muted">Real stories from happy customers across Chicago.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((tmt) => (
            <Card key={tmt.name} className="p-6">
              <div className="flex items-center gap-1 text-yellow-400 mb-3">
                {Array.from({ length: tmt.stars }).map((_, i) => (
                  <span key={i} className="text-xs">★</span>
                ))}
              </div>
              <p className="text-muted text-sm leading-relaxed mb-4">
                "{tmt.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-success" />
                </div>
                <div>
                  <p className="text-sm font-medium text-ink">{tmt.name}</p>
                  <p className="text-xs text-muted">{tmt.location}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
