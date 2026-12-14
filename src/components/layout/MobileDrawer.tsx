import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronDown, Compass, Search, User, X } from 'lucide-react';
import { useAuthStore } from '@/stores/auth';
import { useUiStore } from '@/stores/ui';
import { CURRENCY_CONFIG } from '@/utils/currency';
import type { CurrencyCode, LanguageCode } from '@/types';

const PACKAGE_CATS = [
  { label: 'Domestic India', to: '/packages/domestic' },
  { label: 'International', to: '/packages/international' },
  { label: 'Honeymoon', to: '/packages/honeymoon' },
  { label: 'Family', to: '/packages/family' },
  { label: 'Cruise', to: '/packages/cruise' },
  { label: 'Luxury', to: '/packages/luxury' },
  { label: 'Spiritual', to: '/packages/spiritual' },
  { label: 'Europe', to: '/packages/europe' },
];

export const MobileDrawer: React.FC = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const user = useAuthStore((s) => s.user);
  const {
    mobileMenuOpen,
    setMobileMenuOpen,
    currency,
    setCurrency,
    language,
    setLanguage,
  } = useUiStore();

  const [expandPackages, setExpandPackages] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search, setMobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen, setMobileMenuOpen]);

  if (!mobileMenuOpen) return null;

  const accountTarget = user
    ? user.role === 'admin'
      ? '/admin'
      : user.role === 'agent'
        ? '/b2b'
        : '/dashboard'
    : '/auth/login';

  return (
    <div className="fixed inset-0 z-50 flex justify-end xl:hidden" role="dialog" aria-modal="true" aria-label="Mobile menu">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Drawer panel */}
      <aside className="relative z-10 flex h-full w-[300px] max-w-[88vw] flex-col overflow-y-auto border-l border-ivory/15 bg-midnight p-5 text-ivory shadow-cinema">
        <div className="flex items-center justify-between border-b border-ivory/10 pb-4">
          <Link to="/" className="flex items-center gap-2.5">
            <Compass className="h-5 w-5 text-gold" aria-hidden="true" />
            <div>
              <span className="block font-display text-lg font-bold tracking-wider">SAES</span>
              <span className="block font-tech text-[9px] text-gold">TRAVEL &amp; HOLIDAYS</span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="rounded-full p-2 text-muted-grey hover:bg-ivory/10 hover:text-ivory"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-5 flex-1 space-y-1.5" aria-label="Mobile navigation">
          {[
            { label: t('nav.home'), to: '/' },
            { label: t('nav.destinations'), to: '/destinations' },
            { label: t('nav.groupTours'), to: '/group-tours' },
            { label: t('nav.services'), to: '/services' },
            { label: 'Visa & Forex', to: '/visa' },
            { label: t('nav.offers'), to: '/offers' },
            { label: t('nav.about'), to: '/about' },
            { label: 'Blog', to: '/blog' },
            { label: 'Contact', to: '/contact' },
            { label: 'FAQ', to: '/faq' },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="block rounded-xl px-3 py-2.5 text-sm font-medium text-slate-mist transition hover:bg-ivory/10 hover:text-gold"
            >
              {item.label}
            </Link>
          ))}

          {/* Expandable Packages */}
          <div className="rounded-xl border border-ivory/10 bg-cinema-card/50">
            <button
              type="button"
              aria-expanded={expandPackages}
              onClick={() => setExpandPackages((v) => !v)}
              className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-medium text-ivory"
            >
              <span>{t('nav.packages')}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${expandPackages ? 'rotate-180 text-gold' : ''}`}
              />
            </button>
            {expandPackages && (
              <div className="space-y-1 border-t border-ivory/10 px-3 py-2">
                <Link to="/packages" className="block py-1 text-xs text-gold">
                  All Packages
                </Link>
                {PACKAGE_CATS.map((c) => (
                  <Link
                    key={c.to}
                    to={c.to}
                    className="block py-1 text-xs text-slate-mist hover:text-gold"
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/search?type=flights"
            className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-mist hover:bg-ivory/10 hover:text-gold"
          >
            <Search className="h-4 w-4 text-gold" />
            <span>Search Flights &amp; Hotels</span>
          </Link>
        </nav>

        {/* Controls */}
        <div className="mt-6 space-y-3 border-t border-ivory/10 pt-5">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label htmlFor="mobile-lang" className="mb-1 block font-tech text-[9px] text-muted-grey">
                Language
              </label>
              <select
                id="mobile-lang"
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="w-full rounded-xl border border-ivory/15 bg-cinema-card px-2.5 py-2 text-xs text-ivory"
              >
                <option value="en">English</option>
                <option value="ta">Tamil</option>
                <option value="hi">Hindi</option>
                <option value="ml">Malayalam</option>
                <option value="te">Telugu</option>
              </select>
            </div>
            <div>
              <label htmlFor="mobile-currency" className="mb-1 block font-tech text-[9px] text-muted-grey">
                Currency (Est.)
              </label>
              <select
                id="mobile-currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="w-full rounded-xl border border-ivory/15 bg-cinema-card px-2.5 py-2 text-xs text-ivory"
              >
                {Object.keys(CURRENCY_CONFIG).map((code) => (
                  <option key={code} value={code}>
                    {code}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <Link
            to={accountTarget}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-ivory/20 py-2.5 text-xs font-medium text-ivory hover:border-gold hover:text-gold"
          >
            <User className="h-4 w-4 text-gold" />
            <span>{user ? `${user.name.split(' ')[0]} — Portal` : 'Demo Login / Account'}</span>
          </Link>

          <Link
            to="/enquiry"
            className="flex w-full items-center justify-center rounded-full bg-gold py-3 text-xs font-semibold uppercase tracking-wider text-obsidian hover:bg-gold-dark"
          >
            {t('nav.planTrip')}
          </Link>
        </div>
      </aside>
    </div>
  );
};
