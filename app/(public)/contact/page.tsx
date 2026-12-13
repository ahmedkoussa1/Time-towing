'use client';

import { ContactForm } from '@/components/public/ContactForm';
import { Card } from '@/components/ui/Card';

export const metadata = {
  title: 'Contact Us | Time Towing',
  description:
    'Get in touch with Time Towing. Free towing and instant cash for junk cars in Chicago and suburbs.',
};

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 lg:py-20">
      <div className="lg:grid lg:grid-cols-2 gap-12">
        <Card className="p-8">
          <h1 className="text-3xl font-bold text-ink mb-4">Contact Us</h1>
          <p className="text-muted mb-6">
            Have questions about selling your junk car or need to schedule a
            pickup? Send us a message and we’ll get back to you quickly.
          </p>
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                📞
              </span>
              <div>
                <p className="font-medium text-ink">Call us directly</p>
                <a
                  href="tel:+13125550199"
                  className="text-lg font-bold text-ink hover:text-primary transition"
                >
                  +1-312-555-0199
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                ✉️
              </span>
              <div>
                <p className="font-medium text-ink">Email</p>
                <a
                  href="mailto:info@timetowing.com"
                  className="text-lg font-bold text-ink hover:text-primary transition"
                >
                  info@timetowing.com
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                📍
              </span>
              <div>
                <p className="font-medium text-ink">Location</p>
                <p className="text-lg font-bold text-ink">Chicago, IL, USA</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-8 lg:col-span-1">
          <ContactForm />
        </Card>
      </div>
    </div>
  );
}
