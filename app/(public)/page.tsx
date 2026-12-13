import Link from 'next/link';
import { Hero, ServiceGrid } from '@/components/public/Hero';
import { QuoteForm } from '@/components/public/QuoteForm';
import { Testimonials } from '@/components/public/Testimonial';
import { CTAButton } from '@/components/public/CTAButton';
import { ContactBar } from '@/components/public/Header';

export const metadata = {
  title: 'Cash for Junk Cars in Chicago | Time Towing',
  description:
    'Time Towing pays cash for junk cars in Chicago and suburbs. Free towing, instant cash payment, and free car removal. Get a free quote today.',
};

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <Hero />
      <ServiceGrid />

      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-ink mb-3">Get a Free Quote</h2>
            <p className="text-muted">
              Fill out the quick form below and we’ll get back to you with a
              free, no-obligation cash offer.
            </p>
          </div>
          <QuoteForm />
        </div>
      </section>

      <ContactBar />
      <CTAButton />
      <Testimonials />
    </div>
  );
}
