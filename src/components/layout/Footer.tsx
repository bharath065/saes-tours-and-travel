import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowUp, Compass, Mail, MapPin, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error('Please enter a valid email address.');
      return;
    }
    setSubscribed(true);
    setEmail('');
    toast.success('Demo newsletter preview recorded — no mailing list email sent.');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-ivory/10 bg-obsidian text-slate-mist">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
        {/* Top Newsletter & Brand Row */}
        <div className="grid grid-cols-1 gap-10 border-b border-ivory/10 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-cinema-card text-gold">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <span className="block font-display text-2xl font-bold tracking-[0.14em] text-ivory">
                  SAES TOURS &amp; TRAVELS
                </span>
                <span className="block font-tech text-[10px] text-gold">
                  FROM INDIA TO ANYWHERE IN THE WORLD
                </span>
              </div>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-grey">
              Curated domestic and international holidays, multi-modal travel search, visa guidance, and bespoke concierge planning crafted for Indian travellers.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-xs text-muted-grey">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-gold" /> Chennai, India (Office Placeholder)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-gold" /> +91 44 XXXX XXXX (Placeholder)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-gold" /> hello@saestravels.example
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-12">
            <div className="rounded-3xl border border-ivory/10 bg-cinema-card/70 p-6">
              <p className="font-tech text-[10px] text-gold">SAES DISPATCH (DEMO)</p>
              <h3 className="mt-1 font-display text-2xl uppercase text-ivory">
                Receive Seasonal Journeys &amp; Departure Alerts
              </h3>
              <form onSubmit={handleSubscribe} className="mt-4 flex flex-col gap-3 sm:flex-row">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address for newsletter
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Enter your email address"
                  className="flex-1 rounded-full border border-ivory/15 bg-midnight px-5 py-3 text-sm text-ivory placeholder:text-muted-grey focus:border-gold focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-wider text-obsidian transition hover:bg-gold-dark"
                >
                  Subscribe
                </button>
              </form>
              {subscribed && (
                <p className="mt-2 text-xs text-emerald-300">
                  Demo feedback: subscription validated locally (no external email service connected).
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Multi-column Links (all verified valid routes) */}
        <div className="grid grid-cols-2 gap-8 py-12 sm:grid-cols-3 lg:grid-cols-6">
          <div>
            <h4 className="font-tech text-[10px] text-gold">Destinations</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/packages/domestic" className="hover:text-gold">India (Domestic)</Link></li>
              <li><Link to="/destinations/Asia" className="hover:text-gold">Asia</Link></li>
              <li><Link to="/destinations/Europe" className="hover:text-gold">Europe</Link></li>
              <li><Link to="/destinations/Middle East" className="hover:text-gold">Middle East</Link></li>
              <li><Link to="/destinations/Africa" className="hover:text-gold">Africa</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-tech text-[10px] text-gold">Packages</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/packages/honeymoon" className="hover:text-gold">Honeymoon</Link></li>
              <li><Link to="/packages/family" className="hover:text-gold">Family</Link></li>
              <li><Link to="/group-tours" className="hover:text-gold">Group Tours</Link></li>
              <li><Link to="/packages/corporate" className="hover:text-gold">Corporate</Link></li>
              <li><Link to="/packages/cruise" className="hover:text-gold">Cruise</Link></li>
              <li><Link to="/packages/luxury" className="hover:text-gold">Luxury</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-tech text-[10px] text-gold">Services</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/search?type=flights" className="hover:text-gold">Flights</Link></li>
              <li><Link to="/search?type=hotels" className="hover:text-gold">Hotels</Link></li>
              <li><Link to="/visa" className="hover:text-gold">Visa Assistance</Link></li>
              <li><Link to="/forex" className="hover:text-gold">Forex &amp; Currency</Link></li>
              <li><Link to="/services" className="hover:text-gold">All Services</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-tech text-[10px] text-gold">Company</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-gold">About Us</Link></li>
              <li><Link to="/blog" className="hover:text-gold">Blog</Link></li>
              <li><Link to="/offers" className="hover:text-gold">Offers</Link></li>
              <li><Link to="/contact" className="hover:text-gold">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-tech text-[10px] text-gold">Support</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/faq" className="hover:text-gold">FAQ</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-gold">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-gold">Terms of Use</Link></li>
              <li><Link to="/cancellation-policy" className="hover:text-gold">Cancellation Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-tech text-[10px] text-gold">Portals (Demo)</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/dashboard" className="hover:text-gold">Customer Account</Link></li>
              <li><Link to="/b2b/login" className="hover:text-gold">B2B Agent Portal</Link></li>
              <li><Link to="/admin" className="hover:text-gold">Admin Portal</Link></li>
              <li><Link to="/enquiry" className="text-gold hover:underline">Plan Your Trip →</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Demo Disclaimer */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-ivory/10 pt-8 text-xs text-muted-grey md:flex-row md:items-center">
          <div>
            <p>
              © {new Date().getFullYear()} SAES Tours &amp; Travels. All rights reserved.
            </p>
            <p className="mt-1 text-[11px] text-muted-grey/80">
              Frontend Demonstration Prototype: Sample packages, illustrative currency/forex rates, simulated bookings, and demo portal states are stored locally in your browser. No live supplier or payment transactions occur.
            </p>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 rounded-full border border-ivory/15 bg-cinema-card px-4 py-2 text-xs text-ivory transition hover:border-gold hover:text-gold shrink-0"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
