import Link from 'next/link';

export const metadata = {
  title: 'About Us | Time Towing',
  description:
    'About Time Towing — Chicago’s trusted junk car buyer. Free towing, instant cash payment, and honest service since day one.',
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 lg:py-20">
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-ink mb-6">
            About Time Towing
          </h1>
          <p className="text-muted text-lg leading-relaxed mb-6">
            Time Towing is Chicago’s trusted local buyer of junk, damaged, and
            unwanted vehicles. We make it fast and easy to turn your old car
            into cash — with free towing and instant payment on the spot.
          </p>
          <p className="text-muted text-lg leading-relaxed mb-8">
            Whether your car runs or not, we handle everything from the quote
            to the pickup and paperwork. No hidden fees, no haggling — just a
            fair cash offer and professional service.
          </p>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <span className="text-primary mt-1">✓</span>
              <div>
                <p className="font-medium text-ink">Free towing anywhere in Chicago</p>
                <p className="text-muted text-sm">Suburbs included</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-primary mt-1">✓</span>
              <div>
                <p className="font-medium text-ink">Instant cash payment</p>
                <p className="text-muted text-sm">Paid on the spot at pickup</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-primary mt-1">✓</span>
              <div>
                <p className="font-medium text-ink">All vehicles accepted</p>
                <p className="text-muted text-sm">Running or not, any condition</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card border border-line rounded-xl p-8">
          <h3 className="text-lg font-bold text-ink mb-6">Contact Information</h3>
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                📞
              </span>
              <div>
                <p className="font-medium text-ink">Phone</p>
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
          <div className="mt-8 flex gap-3">
            <Link href="/quote" className="flex-1 inline-flex items-center justify-center px-6 py-3 rounded-lg bg-primary text-bg font-semibold shadow-lg shadow-primary/25 hover:bg-primary-dark transition">
              Get a Quote
            </Link>
            <Link href="/contact" className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-line bg-card text-ink font-semibold hover:bg-card/50 transition">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
