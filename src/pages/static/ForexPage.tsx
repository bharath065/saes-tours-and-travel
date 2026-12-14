import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, Bell, CreditCard, Globe2, Send } from 'lucide-react';
import { MOCK_FOREX_RATES } from '@/services/mock/visaForex';
import { SEO } from '@/components/common/SEO';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

const FOREX_SERVICES = [
  {
    icon: <CreditCard className="h-5 w-5" />,
    title: 'Multi-Currency Travel Cards',
    desc: 'Load up to 15 currencies with predictable demo rate locking for overseas hotel & dining swipes.',
  },
  {
    icon: <Globe2 className="h-5 w-5" />,
    title: 'Foreign Currency Notes',
    desc: 'Doorstep-ready travel cash guidance in USD, EUR, GBP, AED, SGD, THB, and more.',
  },
  {
    icon: <Send className="h-5 w-5" />,
    title: 'International Wire Transfers',
    desc: 'Remittance support guidance for overseas education, family support, and holiday bookings.',
  },
  {
    icon: <Bell className="h-5 w-5" />,
    title: 'Rate Alert Desk',
    desc: 'Submit your target currency brief via enquiry to be notified of indicative desk availability.',
  },
];

export const ForexPage: React.FC = () => {
  const [amount, setAmount] = useState<string>('10000');
  const [fromCode, setFromCode] = useState<string>('INR');
  const [toCode, setToCode] = useState<string>('USD');

  const currencyOptions = useMemo(
    () => [{ code: 'INR', name: 'Indian Rupee', symbol: '₹', buyRateInr: 1, sellRateInr: 1 }, ...MOCK_FOREX_RATES],
    [],
  );

  const convertedValue = useMemo(() => {
    const num = Number(amount);
    if (!Number.isFinite(num) || num <= 0) return 0;
    const fromRate = currencyOptions.find((c) => c.code === fromCode)?.sellRateInr || 1;
    const toRate = currencyOptions.find((c) => c.code === toCode)?.sellRateInr || 1;
    const inrAmount = num * fromRate;
    return inrAmount / toRate;
  }, [amount, fromCode, toCode, currencyOptions]);

  const effectiveUnitRate = useMemo(() => {
    const fromRate = currencyOptions.find((c) => c.code === fromCode)?.sellRateInr || 1;
    const toRate = currencyOptions.find((c) => c.code === toCode)?.sellRateInr || 1;
    return fromRate / toRate;
  }, [fromCode, toCode, currencyOptions]);

  const handleSwap = () => {
    setFromCode(toCode);
    setToCode(fromCode);
  };

  return (
    <div className="bg-obsidian pb-20 pt-28 text-ivory">
      <SEO title="Forex & Currency Converter" path="/forex" />

      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="border-b border-ivory/10 pb-8">
          <p className="font-tech text-[11px] text-gold">ILLUSTRATIVE CURRENCY DESK</p>
          <h1 className="mt-2 font-display text-5xl font-bold uppercase text-ivory sm:text-6xl">
            Forex &amp; Currency Converter
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-mist">
            All buy/sell rates shown below are illustrative frontend demonstration figures, not live authorised-dealer or mid-market exchange quotes.
          </p>
        </div>

        {/* Interactive Converter */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-gold/30 bg-cinema-card p-6 sm:p-8 shadow-cinema lg:col-span-5">
            <Badge variant="gold">Demo Calculator (Sell Rate Basis)</Badge>
            <h2 className="mt-3 font-display text-3xl uppercase text-ivory">
              Currency Converter
            </h2>

            <div className="mt-6 space-y-4">
              <div>
                <label htmlFor="fx-amount" className="mb-1.5 block font-tech text-[10px] text-gold">
                  Amount
                </label>
                <input
                  id="fx-amount"
                  type="number"
                  min={0}
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full rounded-2xl border border-ivory/15 bg-midnight px-4 py-3 font-mono text-lg text-ivory focus:border-gold focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-11 items-end gap-2">
                <div className="col-span-5">
                  <label htmlFor="fx-from" className="mb-1.5 block font-tech text-[10px] text-gold">
                    From
                  </label>
                  <select
                    id="fx-from"
                    value={fromCode}
                    onChange={(e) => setFromCode(e.target.value)}
                    className="w-full rounded-2xl border border-ivory/15 bg-midnight px-3 py-3 text-sm text-ivory"
                  >
                    {currencyOptions.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.code} — {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-span-1 flex justify-center pb-1">
                  <button
                    type="button"
                    onClick={handleSwap}
                    aria-label="Swap currencies"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 bg-midnight text-gold hover:bg-gold hover:text-obsidian transition"
                  >
                    <ArrowLeftRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="col-span-5">
                  <label htmlFor="fx-to" className="mb-1.5 block font-tech text-[10px] text-gold">
                    To
                  </label>
                  <select
                    id="fx-to"
                    value={toCode}
                    onChange={(e) => setToCode(e.target.value)}
                    className="w-full rounded-2xl border border-ivory/15 bg-midnight px-3 py-3 text-sm text-ivory"
                  >
                    {currencyOptions.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.code} — {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="rounded-2xl border border-ivory/15 bg-midnight p-5">
                <span className="block font-tech text-[9px] text-muted-grey">
                  Illustrative Converted Amount
                </span>
                <div className="mt-1 font-display text-4xl font-bold text-gold">
                  {convertedValue.toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}{' '}
                  {toCode}
                </div>
                <p className="mt-2 font-mono text-[11px] text-slate-mist">
                  1 {fromCode} ≈ {effectiveUnitRate.toFixed(4)} {toCode} (Illustrative demo rate)
                </p>
              </div>

              <Link to={`/enquiry?destination=${encodeURIComponent(`Forex (${toCode})`)}`} className="block">
                <Button className="w-full" size="lg">
                  Enquire Now
                </Button>
              </Link>
            </div>
          </div>

          {/* 12 Currency Quote Table */}
          <div className="rounded-3xl border border-ivory/10 bg-cinema-card p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl uppercase text-ivory">
                Illustrative Exchange Table (INR)
              </h2>
              <Badge variant="amber">Demo Reference Rates Only</Badge>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-ivory/10 font-tech text-[10px] text-gold">
                    <th className="py-3 pr-4">Currency</th>
                    <th className="py-3 pr-4">Code</th>
                    <th className="py-3 pr-4 text-right">Illustrative Buy (₹)</th>
                    <th className="py-3 text-right">Illustrative Sell (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ivory/10">
                  {MOCK_FOREX_RATES.map((rate) => (
                    <tr key={rate.code} className="hover:bg-ivory/5">
                      <td className="py-3 pr-4 font-medium text-ivory">{rate.name}</td>
                      <td className="py-3 pr-4 font-mono text-gold">{rate.code}</td>
                      <td className="py-3 pr-4 text-right font-mono text-slate-mist">
                        ₹{rate.buyRateInr}
                      </td>
                      <td className="py-3 text-right font-mono text-ivory">₹{rate.sellRateInr}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 4 Forex Services */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FOREX_SERVICES.map((svc) => (
            <div key={svc.title} className="rounded-3xl border border-ivory/10 bg-cinema-card p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/15 text-gold">
                {svc.icon}
              </div>
              <h3 className="mt-4 font-display text-xl uppercase text-ivory">{svc.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-mist">{svc.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
