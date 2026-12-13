'use client';

import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-line bg-card pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-bold text-bg">
                TT
              </div>
              <span className="text-lg font-bold text-ink">Time Towing</span>
            </div>
            <p className="text-muted text-sm max-w-xs">
              Cash for junk cars in Chicago and suburbs. Free towing, instant
              cash payment, and honest service.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-bold text-ink uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <Link href="/services" className="hover:text-primary transition">
                  Junk Car Removal
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary transition">
                  Buy Used Cars
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary transition">
                  Free Car Removal
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary transition">
                  Instant Cash Payment
                </Link>
              </li>
              <li>
                <Link href="/service-areas/chicago" className="hover:text-primary transition">
                  Service Areas
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-ink uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-2 text-sm text-muted">
                        <li>
                          <Link href="/about" className="hover:text-primary transition">
                            About Us
                          </Link>
                        </li>
                        <li>
                          <Link href="/contact" className="hover:text-primary transition">
                            Contact Us
                          </Link>
                        </li>
                        <li>
                          <Link href="/faq" className="hover:text-primary transition">
                            FAQ
                          </Link>
                        </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-ink uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-muted">
              <li className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 0 7H4.11a2 2 0 0 1-2 1.72v3" />
                  <polyline points="22 12 18 12 15 21" />
                </svg>
                +1-312-555-0199
              </li>
              <li className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2" />
                  <polyline points="22 6 12 13 2 6" />
                </svg>
                info@timetowing.com
              </li>
              <li className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="1 3 1 22 23 22 23 3" />
                  <path d="M3 9h18" />
                  <path d="M5 14h14" />
                  <path d="M10 19h4" />
                </svg>
                Chicago, IL, USA
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-line pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted">
          <p>© 2026 Time Towing. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="/" className="hover:text-primary transition">
              Home
            </a>
            <a href="/services" className="hover:text-primary transition">
              Services
            </a>
            <a href="/about" className="hover:text-primary transition">
              About
            </a>
            <a href="/contact" className="hover:text-primary transition">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
