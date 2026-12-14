import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { CheckCircle2, Copy, Tag, XCircle } from 'lucide-react';
import { useCatalogStore } from '@/stores/catalog';
import { SEO } from '@/components/common/SEO';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SafeImage } from '@/components/ui/Feedback';
import { formatInrExact } from '@/utils/currency';
import { formatReadableDate } from '@/utils/storage';

const SAMPLE_PACKAGE_PRICE = 85000;

export const OffersPage: React.FC = () => {
  const offers = useCatalogStore((s) => s.offers);
  const [couponInput, setCouponInput] = useState('');
  const [appliedResult, setAppliedResult] = useState<{
    valid: boolean;
    message: string;
    discountInr: number;
  } | null>(null);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      toast.error('Enter a demo coupon code first.');
      return;
    }
    const found = offers.find((o) => o.code.toUpperCase() === code);
    if (!found) {
      setAppliedResult({
        valid: false,
        message: `Coupon "${code}" was not found in our active sample campaigns.`,
        discountInr: 0,
      });
      return;
    }
    const todayIso = new Date().toISOString().split('T')[0];
    if (!found.active || found.validUntil < todayIso) {
      setAppliedResult({
        valid: false,
        message: `Campaign "${found.code}" is currently inactive or expired.`,
        discountInr: 0,
      });
      return;
    }

    const discount =
      found.discountType === 'percent'
        ? Math.round((SAMPLE_PACKAGE_PRICE * found.discountValue) / 100)
        : found.discountValue;

    setAppliedResult({
      valid: true,
      message: `Applied ${found.code} (${found.title}) — ${found.discountLabel}`,
      discountInr: discount,
    });
    toast.success(`Demo coupon ${found.code} validated!`);
  };

  return (
    <div className="bg-obsidian pb-20 pt-28 text-ivory">
      <SEO title="Offers & Promotions (Sample)" path="/offers" />

      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-ivory/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-tech text-[11px] text-gold">SAMPLE PROMOTIONAL CAMPAIGNS</p>
            <h1 className="mt-2 font-display text-5xl font-bold uppercase text-ivory sm:text-6xl">
              Offers &amp; Travel Privileges
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-mist">
              All campaigns use future-relative demonstration dates and local promo validation—no live discount engine is connected.
            </p>
          </div>
          <Badge variant="amber">Sample Campaigns (Demo)</Badge>
        </div>

        {/* Interactive Demo Coupon Validator */}
        <div className="mt-10 grid grid-cols-1 gap-6 rounded-3xl border border-gold/30 bg-cinema-card p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-tech text-[10px] text-gold">FRONTEND COUPON DEMONSTRATION</p>
            <h2 className="mt-1 font-display text-3xl uppercase text-ivory">
              Test a Sample Promo Code
            </h2>
            <p className="mt-1 text-xs text-muted-grey">
              Try <code className="text-gold">EARLYBIRD15</code>, <code className="text-gold">HONEYMOON</code>,{' '}
              <code className="text-gold">GROUP6</code>, or <code className="text-gold">WEEKEND</code>.
            </p>

            <form onSubmit={handleApplyCoupon} className="mt-5 flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Enter promo code (e.g. EARLYBIRD15)"
                aria-label="Demo coupon code"
                className="flex-1 rounded-full border border-ivory/20 bg-midnight px-5 py-3 font-mono text-sm uppercase text-ivory focus:border-gold focus:outline-none"
              />
              <Button type="submit" size="lg">
                Validate Coupon (Demo)
              </Button>
            </form>

            {appliedResult && (
              <div
                className={`mt-4 flex items-center gap-2.5 rounded-2xl border p-3.5 text-xs ${
                  appliedResult.valid
                    ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300'
                    : 'border-rose-400/35 bg-rose-500/10 text-rose-300'
                }`}
              >
                {appliedResult.valid ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0" />
                )}
                <span>{appliedResult.message}</span>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-ivory/10 bg-midnight p-5 lg:col-span-5">
            <span className="font-tech text-[10px] text-gold">Indicative Demo Price Summary</span>
            <div className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-grey">Sample Holiday Base Value</span>
                <span className="font-mono text-ivory">{formatInrExact(SAMPLE_PACKAGE_PRICE)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-grey">Indicative Demo Savings</span>
                <span className="font-mono text-emerald-300">
                  -{formatInrExact(appliedResult?.discountInr || 0)}
                </span>
              </div>
              <div className="flex justify-between border-t border-ivory/10 pt-2 font-bold">
                <span className="text-ivory">Illustrative Net Total</span>
                <span className="font-mono text-gold">
                  {formatInrExact(Math.max(0, SAMPLE_PACKAGE_PRICE - (appliedResult?.discountInr || 0)))}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Campaign Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="overflow-hidden rounded-3xl border border-ivory/10 bg-cinema-card shadow-cinema"
            >
              <div className="relative h-52 w-full">
                <SafeImage src={offer.image} alt={offer.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-cinema-card via-cinema-card/30 to-transparent" />
                <div className="absolute left-5 top-5 flex gap-2">
                  <Badge variant="gold">{offer.category}</Badge>
                  <Badge variant={offer.active ? 'emerald' : 'slate'}>
                    {offer.active ? 'Demo Active' : 'Paused'}
                  </Badge>
                </div>
              </div>

              <div className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-3xl uppercase text-ivory">{offer.title}</h2>
                  <span className="text-sm font-semibold text-gold">{offer.discountLabel}</span>
                </div>

                <p className="mt-2 text-sm text-slate-mist">{offer.description}</p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold/30 bg-midnight px-4 py-3">
                  <div>
                    <span className="block font-tech text-[9px] text-muted-grey">Promo Code</span>
                    <span className="font-mono text-lg font-bold text-gold">{offer.code}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setCouponInput(offer.code);
                        navigator.clipboard?.writeText(offer.code);
                        toast.success(`Copied ${offer.code} into validator`);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-ivory/20 px-3 py-1.5 text-xs text-ivory hover:border-gold hover:text-gold"
                    >
                      <Copy className="h-3.5 w-3.5" /> Use Code
                    </button>
                  </div>
                </div>

                <p className="mt-3 text-xs text-muted-grey">
                  Demo validity until <strong className="text-ivory">{formatReadableDate(offer.validUntil)}</strong>
                </p>

                <ul className="mt-3 space-y-1 text-xs text-muted-grey">
                  {offer.terms.map((t) => (
                    <li key={t}>• {t}</li>
                  ))}
                </ul>

                <div className="mt-5">
                  <Link to="/packages">
                    <Button variant="outline" size="sm" icon={<Tag className="h-3.5 w-3.5" />}>
                      Explore Applicable Packages
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
