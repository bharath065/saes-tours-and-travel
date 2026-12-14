import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, FileText, Search } from 'lucide-react';
import { MOCK_VISA_DATA } from '@/services/mock/visaForex';
import { SEO } from '@/components/common/SEO';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Accordion, type AccordionItem } from '@/components/ui/Interactive';
import { EmptyState } from '@/components/ui/Feedback';

export const VisaPage: React.FC = () => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MOCK_VISA_DATA;
    return MOCK_VISA_DATA.filter(
      (v) =>
        v.country.toLowerCase().includes(q) ||
        v.region.toLowerCase().includes(q) ||
        v.visaType.toLowerCase().includes(q),
    );
  }, [query]);

  const items: AccordionItem[] = filtered.map((v) => ({
    id: v.id,
    title: (
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-2xl" aria-hidden="true">
          {v.flag}
        </span>
        <span className="font-display text-2xl uppercase text-ivory">{v.country}</span>
        <Badge variant="gold">{v.region}</Badge>
      </div>
    ),
    subtitle: `${v.visaType} • Processing: ${v.processingTime}`,
    content: (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-3 rounded-2xl bg-midnight p-4 text-xs sm:grid-cols-3">
          <div>
            <span className="block font-tech text-[9px] text-gold">Processing Time</span>
            <span className="mt-1 block text-ivory">{v.processingTime}</span>
          </div>
          <div>
            <span className="block font-tech text-[9px] text-gold">Typical Validity</span>
            <span className="mt-1 block text-ivory">{v.validity}</span>
          </div>
          <div>
            <span className="block font-tech text-[9px] text-gold">Sample Fee</span>
            <span className="mt-1 block text-ivory">{v.feeInr}</span>
          </div>
        </div>

        <div>
          <span className="font-tech text-[10px] text-gold">Illustrative Document Checklist</span>
          <ul className="mt-2 space-y-2">
            {v.documents.map((doc) => (
              <li key={doc} className="flex items-start gap-2 text-xs text-slate-mist">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span>{doc}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="rounded-xl border border-ivory/10 bg-ocean/60 p-3 text-xs text-slate-mist">
          <strong>Advisory Note:</strong> {v.notes}
        </p>

        <div>
          <Link to={`/enquiry?destination=${encodeURIComponent(`${v.country} Visa Assistance`)}`}>
            <Button size="sm">Enquire for {v.country} Visa Support</Button>
          </Link>
        </div>
      </div>
    ),
  }));

  return (
    <div className="bg-obsidian pb-20 pt-28 text-ivory">
      <SEO title="Visa Assistance Directory" path="/visa" />

      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-ivory/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-tech text-[11px] text-gold">INDIAN PASSPORT ADVISORY (SAMPLE)</p>
            <h1 className="mt-2 font-display text-5xl font-bold uppercase text-ivory sm:text-6xl">
              Visa Assistance
            </h1>
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search country (e.g. Japan, Schengen)..."
              aria-label="Search visa country"
              className="w-72 rounded-full border border-ivory/15 bg-cinema-card py-2.5 pl-10 pr-4 text-sm text-ivory focus:border-gold focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-400/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            <strong>Illustrative Sample Data Notice:</strong> All 12 visa entries below are frontend sample reference summaries, not an official government visa application portal. Always verify active fees, e-Visa schemes, and embassy rules before booking flights.
          </span>
        </div>

        <div className="mt-8">
          {filtered.length === 0 ? (
            <EmptyState
              icon={<FileText className="h-7 w-7" />}
              title="No matching countries"
              description="Try another country name or clear the search input."
              actionLabel="Show All 12 Countries"
              onAction={() => setQuery('')}
            />
          ) : (
            <Accordion items={items} allowMultiple defaultOpenIds={[filtered[0]?.id]} />
          )}
        </div>
      </div>
    </div>
  );
};
