import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, Search } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { Button } from '@/components/ui/Button';
import { Accordion, Tabs } from '@/components/ui/Interactive';
import { EmptyState } from '@/components/ui/Feedback';

interface FaqEntry {
  id: string;
  category: 'Booking & Payments' | 'Cancellation & Refunds' | 'Travel & Destinations' | 'Group Tours';
  question: string;
  answer: string;
}

const FAQ_ENTRIES: FaqEntry[] = [
  // Booking & Payments (4)
  {
    id: 'faq-1',
    category: 'Booking & Payments',
    question: 'How do I book a holiday package or flight with SAES?',
    answer:
      'You can explore packages or search sample flights, hotels, trains, buses, and cruises directly on this site, then follow the 4-stage demo booking journey or submit a custom enquiry. In live production, final bookings are confirmed against partner supplier availability.',
  },
  {
    id: 'faq-2',
    category: 'Booking & Payments',
    question: 'What payment methods are supported?',
    answer:
      'Our booking demonstration supports UPI, Debit/Credit Cards, and Netbanking selectors. Production payment processing will operate through an authorised Indian payment gateway.',
  },
  {
    id: 'faq-3',
    category: 'Booking & Payments',
    question: 'Is an advance deposit accepted for holiday packages?',
    answer:
      'For customised and group packages, typically an initial booking deposit secures flights and peak-season hotels while the balance is due prior to departure (exact milestone terms depend on airline and resort contracts).',
  },
  {
    id: 'faq-4',
    category: 'Booking & Payments',
    question: 'Are instalment or EMI plans available?',
    answer:
      'Credit card EMI and staged milestone payments can be discussed during itinerary finalisation with a SAES holiday specialist.',
  },
  // Cancellation & Refunds (2)
  {
    id: 'faq-5',
    category: 'Cancellation & Refunds',
    question: 'How does the cancellation process work?',
    answer:
      'You can request a demo cancellation from Dashboard → My Bookings, or review our illustrative tiered cancellation policy page. Final cancellation charges depend on airline fare rules and hotel cut-off windows.',
  },
  {
    id: 'faq-6',
    category: 'Cancellation & Refunds',
    question: 'How long do refunds typically take?',
    answer:
      'Our sample policy illustrates a 7–10 business day refund timeline once supplier credits are received and approved.',
  },
  // Travel & Destinations (4)
  {
    id: 'faq-7',
    category: 'Travel & Destinations',
    question: 'Can SAES customise an itinerary for my family or honeymoon?',
    answer:
      'Yes. Every package can be tailored around your departure city, hotel category, meal preferences, and travel pace using the Plan Your Trip enquiry form.',
  },
  {
    id: 'faq-8',
    category: 'Travel & Destinations',
    question: 'Do you assist with international visas?',
    answer:
      'Yes, visit our Visa Assistance page for illustrative checklists across 12+ destinations including Schengen, UK, Japan, Singapore, Dubai, Thailand, and Bali.',
  },
  {
    id: 'faq-9',
    category: 'Travel & Destinations',
    question: 'Should I purchase travel insurance?',
    answer:
      'We strongly advise comprehensive travel medical and baggage protection on every international trip—and it is mandatory for Schengen visa applications.',
  },
  {
    id: 'faq-10',
    category: 'Travel & Destinations',
    question: 'Can you accommodate vegetarian, Jain, or accessibility requirements?',
    answer:
      'Yes. Please mention dietary preferences, wheelchair assistance, or senior-friendly room proximity in the enquiry form’s special requirements section.',
  },
  // Group Tours (2)
  {
    id: 'faq-11',
    category: 'Group Tours',
    question: 'What is included in SAES fixed-departure group tours?',
    answer:
      'Fixed departures combine curated hotels, sightseeing transfers, breakfast/selected meals, and group coordination. Visit the Group Tours page to inspect sample upcoming batches.',
  },
  {
    id: 'faq-12',
    category: 'Group Tours',
    question: 'Can solo travellers or small families join a group departure?',
    answer:
      'Absolutely. Solo travellers, couples, and families are welcome on our hosted small-group tours subject to single-supplement or twin-sharing room choice.',
  },
];

const CATEGORIES = [
  'All',
  'Booking & Payments',
  'Cancellation & Refunds',
  'Travel & Destinations',
  'Group Tours',
] as const;

export const FaqPage: React.FC = () => {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return FAQ_ENTRIES.filter((item) => {
      if (cat !== 'All' && item.category !== cat) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          item.question.toLowerCase().includes(q) ||
          item.answer.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [cat, query]);

  return (
    <div className="bg-obsidian pb-20 pt-28 text-ivory">
      <SEO title="Frequently Asked Questions" path="/faq" />

      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-ivory/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-tech text-[11px] text-gold">HELP &amp; GUIDANCE</p>
            <h1 className="mt-2 font-display text-5xl font-bold uppercase text-ivory sm:text-6xl">
              Frequently Asked Questions
            </h1>
          </div>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions..."
              aria-label="Search FAQ"
              className="w-72 rounded-full border border-ivory/15 bg-cinema-card py-2.5 pl-10 pr-4 text-sm text-ivory focus:border-gold focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6">
          <Tabs
            activeId={cat}
            onChange={(id) => setCat(id as (typeof CATEGORIES)[number])}
            tabs={CATEGORIES.map((c) => ({
              id: c,
              label: c,
              count: c === 'All' ? FAQ_ENTRIES.length : FAQ_ENTRIES.filter((x) => x.category === c).length,
            }))}
          />
        </div>

        <div className="mt-8">
          {filtered.length === 0 ? (
            <EmptyState
              icon={<HelpCircle className="h-7 w-7" />}
              title="No matching FAQ topics"
              description="Try a different keyword or reset the category tab."
              actionLabel="Reset Search"
              onAction={() => {
                setQuery('');
                setCat('All');
              }}
            />
          ) : (
            <Accordion
              allowMultiple
              defaultOpenIds={[filtered[0]?.id]}
              items={filtered.map((f) => ({
                id: f.id,
                title: f.question,
                subtitle: f.category,
                content: f.answer,
              }))}
            />
          )}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-gold/25 bg-cinema-card p-7">
          <div>
            <h2 className="font-display text-2xl uppercase text-ivory">Still Have Questions?</h2>
            <p className="mt-1 text-sm text-slate-mist">
              Reach out through our contact form or start a bespoke trip enquiry.
            </p>
          </div>
          <div className="flex gap-3">
            <Link to="/contact">
              <Button variant="outline">Contact Support</Button>
            </Link>
            <Link to="/enquiry">
              <Button>Plan Your Trip</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
