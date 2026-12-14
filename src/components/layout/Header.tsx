import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ChevronDown,
  Compass,
  Globe,
  Menu,
  Search,
  User,
} from 'lucide-react';
import { useAuthStore } from '@/stores/auth';
import { useUiStore } from '@/stores/ui';
import { CURRENCY_CONFIG } from '@/utils/currency';
import type { CurrencyCode, LanguageCode } from '@/types';

const DESTINATION_DROPDOWN = [
  { label: 'Domestic India', to: '/packages/domestic' },
  { label: 'International Holidays', to: '/packages/international' },
  { label: 'Asia', to: '/destinations/Asia' },
  { label: 'Europe', to: '/destinations/Europe' },
  { label: 'Middle East', to: '/destinations/Middle East' },
  { label: 'Africa', to: '/destinations/Africa' },
  { label: 'Americas', to: '/destinations/North America' },
  { label: 'Oceania', to: '/destinations/Oceania' },
];

const PACKAGE_DROPDOWN = [
  { label: 'Honeymoon', to: '/packages/honeymoon' },
  { label: 'Family', to: '/packages/family' },
  { label: 'Cruise', to: '/packages/cruise' },
  { label: 'Educational', to: '/packages/educational' },
  { label: 'Spiritual', to: '/packages/spiritual' },
  { label: 'Luxury', to: '/packages/luxury' },
  { label: 'Corporate & MICE', to: '/packages/corporate' },
  { label: 'Destination Wedding', to: '/packages/wedding' },
  { label: 'Europe', to: '/packages/europe' },
  { label: 'Customised', to: '/packages/customised' },
];

const SERVICES_DROPDOWN = [
  { label: 'Flights', to: '/search?type=flights' },
  { label: 'Hotels', to: '/search?type=hotels' },
  { label: 'Trains', to: '/search?type=trains' },
  { label: 'Buses', to: '/search?type=buses' },
  { label: 'Cruises', to: '/search?type=cruises' },
  { label: 'Visa Assistance', to: '/visa' },
  { label: 'Forex & Currency', to: '/forex' },
  { label: 'Travel Insurance', to: '/services#insurance' },
];

const ABOUT_DROPDOWN = [
  { label: 'About Us', to: '/about' },
  { label: 'Travel Journal (Blog)', to: '/blog' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'FAQ', to: '/faq' },
];

const LANGUAGES: Array<{ code: LanguageCode; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'ta', label: 'தமிழ் (Tamil)' },
  { code: 'hi', label: 'हिन्दी (Hindi)' },
  { code: 'ml', label: 'മലയാളം (Malayalam)' },
  { code: 'te', label: 'తెలుగు (Telugu)' },
];

export const Header: React.FC = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const { currency, setCurrency, language, setLanguage, setMobileMenuOpen } = useUiStore();

  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const isHomepage = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
  }, [location.pathname, location.search]);

  const headerBg =
    scrolled || !isHomepage
      ? 'bg-obsidian/90 backdrop-blur-xl border-b border-ivory/10 shadow-lg'
      : 'bg-gradient-to-b from-obsidian/80 via-obsidian/35 to-transparent';

  const accountTarget = user
    ? user.role === 'admin'
      ? '/admin'
      : user.role === 'agent'
        ? '/b2b'
        : '/dashboard'
    : '/auth/login';

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${headerBg}`}>
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Left: Brand Identity */}
        <Link to="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/45 bg-obsidian/70 text-gold transition-transform duration-300 group-hover:rotate-45">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="leading-none">
            <span className="block font-display text-xl font-bold tracking-[0.14em] text-ivory">
              {t('brand.name')}
            </span>
            <span className="mt-0.5 block font-tech text-[9px] tracking-[0.22em] text-gold">
              {t('brand.subtitle')}
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 xl:flex">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `relative py-1 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                isActive ? 'text-gold' : 'text-ivory/85 hover:text-ivory'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {t('nav.home')}
                {isActive && <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gold" />}
              </>
            )}
          </NavLink>

          {/* Dropdown helper */}
          {[
            { id: 'destinations', label: t('nav.destinations'), to: '/destinations', items: DESTINATION_DROPDOWN },
            { id: 'packages', label: t('nav.packages'), to: '/packages', items: PACKAGE_DROPDOWN },
            { id: 'services', label: t('nav.services'), to: '/services', items: SERVICES_DROPDOWN },
          ].map((group) => (
            <div
              key={group.id}
              className="relative"
              onMouseEnter={() => setOpenMenu(group.id)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                aria-expanded={openMenu === group.id}
                onClick={() => navigate(group.to)}
                className="inline-flex items-center gap-1 py-1 text-xs font-medium uppercase tracking-[0.14em] text-ivory/85 transition-colors hover:text-gold"
              >
                <span>{group.label}</span>
                <ChevronDown className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              </button>
              {openMenu === group.id && (
                <div className="absolute left-0 top-full pt-2">
                  <div className="w-56 rounded-2xl border border-ivory/15 bg-midnight/95 p-2 shadow-cinema backdrop-blur-xl">
                    {group.items.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="block rounded-xl px-3.5 py-2 text-xs text-slate-mist transition hover:bg-gold/15 hover:text-gold"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          <NavLink
            to="/group-tours"
            className={({ isActive }) =>
              `relative py-1 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                isActive ? 'text-gold' : 'text-ivory/85 hover:text-ivory'
              }`
            }
          >
            {t('nav.groupTours')}
          </NavLink>

          <NavLink
            to="/offers"
            className={({ isActive }) =>
              `relative py-1 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                isActive ? 'text-gold' : 'text-ivory/85 hover:text-ivory'
              }`
            }
          >
            {t('nav.offers')}
          </NavLink>

          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('about')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-expanded={openMenu === 'about'}
              onClick={() => navigate('/about')}
              className="inline-flex items-center gap-1 py-1 text-xs font-medium uppercase tracking-[0.14em] text-ivory/85 transition-colors hover:text-gold"
            >
              <span>{t('nav.about')}</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            </button>
            {openMenu === 'about' && (
              <div className="absolute left-0 top-full pt-2">
                <div className="w-48 rounded-2xl border border-ivory/15 bg-midnight/95 p-2 shadow-cinema backdrop-blur-xl">
                  {ABOUT_DROPDOWN.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block rounded-xl px-3.5 py-2 text-xs text-slate-mist transition hover:bg-gold/15 hover:text-gold"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right: Utility Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/search?type=flights"
            aria-label={t('nav.search')}
            className="rounded-full p-2 text-ivory/85 transition hover:bg-ivory/10 hover:text-gold"
          >
            <Search className="h-4 w-4" />
          </Link>

          {/* Language Selector */}
          <div className="relative hidden md:block">
            <label htmlFor="header-lang" className="sr-only">
              Select language
            </label>
            <div className="flex items-center gap-1 rounded-full border border-ivory/15 bg-obsidian/50 px-2.5 py-1.5 text-xs text-ivory">
              <Globe className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <select
                id="header-lang"
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="bg-transparent text-xs text-ivory focus:outline-none cursor-pointer"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code} className="bg-midnight text-ivory">
                    {l.code.toUpperCase()}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Currency Selector */}
          <div className="relative hidden sm:block">
            <label htmlFor="header-currency" className="sr-only">
              Select currency
            </label>
            <select
              id="header-currency"
              title="Illustrative currency conversion rates"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="rounded-full border border-ivory/15 bg-obsidian/50 px-3 py-1.5 text-xs font-medium text-ivory focus:outline-none cursor-pointer hover:border-gold/40"
            >
              {Object.values(CURRENCY_CONFIG).map((c) => (
                <option key={c.code} value={c.code} className="bg-midnight text-ivory">
                  {c.code} ({c.symbol.trim()})
                </option>
              ))}
            </select>
          </div>

          {/* Account */}
          <Link
            to={accountTarget}
            aria-label={user ? t('nav.dashboard') : t('nav.account')}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-ivory/15 bg-obsidian/50 px-3 py-1.5 text-xs font-medium text-ivory transition hover:border-gold hover:text-gold"
          >
            <User className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span className="max-w-[90px] truncate">
              {user ? user.name.split(' ')[0] : t('nav.account')}
            </span>
          </Link>

          {/* Primary CTA */}
          <Link
            to="/enquiry"
            className="hidden lg:inline-flex items-center rounded-full bg-gold px-4 py-2 text-xs font-semibold uppercase tracking-wider text-obsidian transition hover:bg-gold-dark"
          >
            {t('nav.planTrip')}
          </Link>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="rounded-full border border-ivory/15 bg-obsidian/60 p-2 text-ivory transition hover:border-gold hover:text-gold xl:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
