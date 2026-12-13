import { QuoteForm } from '@/components/public/QuoteForm';
import { Card } from '@/components/ui/Card';

export const metadata = {
  title: 'Get a Free Quote | Time Towing',
  description:
    'Get a free, no-obligation cash quote for your junk car in Chicago. Free towing and instant cash payment.',
};

export default function QuotePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 lg:py-20">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-ink mb-4">
          Get a Free Cash Quote
        </h1>
        <p className="text-muted max-w-xl mx-auto">
          Tell us about your vehicle and we’ll give you a fair cash offer.
          Free towing, no hidden fees, paid on the spot.
        </p>
      </div>

      <Card className="p-6 md:p-10">
        <QuoteForm />
      </Card>

      <div className="mt-12 grid md:grid-cols-3 gap-6 text-center">
        <Card className="p-6">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mx-auto mb-4">
            <span className="text-2xl">📞</span>
          </div>
          <h3 className="font-bold text-ink mb-2">Prefer to call?</h3>
          <p className="text-muted text-sm">+1-312-555-0199</p>
          <a href="tel:+13125550199" className="text-primary font-medium hover:underline">
            Call now
          </a>
        </Card>
        <Card className="p-6">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mx-auto mb-4">
            <span className="text-2xl">💰</span>
          </div>
          <h3 className="font-bold text-ink mb-2">Instant Cash</h3>
          <p className="text-muted text-sm">
            Paid on the spot when we pick up your vehicle.
          </p>
        </Card>
        <Card className="p-6">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mx-auto mb-4">
            <span className="text-2xl">🚚</span>
          </div>
          <h3 className="font-bold text-ink mb-2">Free Towing</h3>
          <p className="text-muted text-sm">
            Free removal from anywhere in Chicago and suburbs.
          </p>
        </Card>
      </div>
    </div>
  );
}
