import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Calendar, ChevronDown, MapPin, Users } from 'lucide-react';
import { MOCK_GROUP_DEPARTURES } from '@/services/mock/packages';
import { SEO } from '@/components/common/SEO';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PriceDisplay } from '@/components/ui/DisplayUtils';
import { EmptyState, SafeImage } from '@/components/ui/Feedback';
import { formatReadableDate } from '@/utils/storage';

export const GroupTours: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialDest = searchParams.get('destination') || 'All';
  const initialMonth = searchParams.get('month') || 'All';

  const [destFilter, setDestFilter] = useState(initialDest);
  const [monthFilter, setMonthFilter] = useState(initialMonth);
  const [durationFilter, setDurationFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'date' | 'price-asc' | 'seats'>('date');
  const [expandedId, setExpandedId] = useState<string | null>(MOCK_GROUP_DEPARTURES[0]?.id || null);

  const destinations = ['All', ...Array.from(new Set(MOCK_GROUP_DEPARTURES.map((g) => g.destination)))];

  const months = [
    'All',
    ...Array.from(
      new Set(
        MOCK_GROUP_DEPARTURES.map((g) =>
          new Date(g.departureDate).toLocaleDateString('en-US', { month: 'long' }),
        ),
      ),
    ),
  ];

  const filtered = useMemo(() => {
    const list = MOCK_GROUP_DEPARTURES.filter((g) => {
      if (destFilter !== 'All' && !g.destination.toLowerCase().includes(destFilter.toLowerCase())) {
        return false;
      }
      if (monthFilter !== 'All') {
        const depMonth = new Date(g.departureDate).toLocaleDateString('en-US', { month: 'long' });
        if (depMonth.toLowerCase() !== monthFilter.toLowerCase()) return false;
      }
      if (durationFilter === 'short' && g.days > 6) return false;
      if (durationFilter === 'extended' && g.days <= 6) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceInr - b.priceInr;
      if (sortBy === 'seats') return (b.seatCapacity - b.seatsUsed) - (a.seatCapacity - a.seatsUsed);
      return a.departureDate.localeCompare(b.departureDate);
    });
  }, [destFilter, monthFilter, durationFilter, sortBy]);

  return (
    <div className="bg-obsidian pb-20 pt-28 text-ivory">
      <SEO title="Group Tours & Fixed Departures" path="/group-tours" />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-ivory/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-tech text-[11px] text-gold">HOSTED SMALL-GROUP DEPARTURES</p>
            <h1 className="mt-2 font-display text-5xl font-bold uppercase tracking-tight text-ivory sm:text-6xl">
              Group Tours &amp; Fixed Departures
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-mist">
              Join scheduled departures curated for Indian travellers. Sample departure dates and seat counts shown below are future-relative demonstration data—not live inventory holds.
            </p>
          </div>
          <Badge variant="amber">Sample Seat Availability (Demo)</Badge>
        </div>

        {/* Filters */}
        <div className="mt-8 grid grid-cols-1 gap-4 rounded-3xl border border-ivory/10 bg-cinema-card p-5 sm:grid-cols-4">
          <div>
            <label htmlFor="grp-dest" className="mb-1.5 block font-tech text-[10px] text-gold">
              Destination
            </label>
            <select
              id="grp-dest"
              value={destFilter}
              onChange={(e) => setDestFilter(e.target.value)}
              className="w-full rounded-xl border border-ivory/15 bg-midnight px-3 py-2.5 text-sm text-ivory"
            >
              {destinations.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="grp-month" className="mb-1.5 block font-tech text-[10px] text-gold">
              Departure Month
            </label>
            <select
              id="grp-month"
              value={monthFilter}
              onChange={(e) => setMonthFilter(e.target.value)}
              className="w-full rounded-xl border border-ivory/15 bg-midnight px-3 py-2.5 text-sm text-ivory"
            >
              {months.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="grp-dur" className="mb-1.5 block font-tech text-[10px] text-gold">
              Duration
            </label>
            <select
              id="grp-dur"
              value={durationFilter}
              onChange={(e) => setDurationFilter(e.target.value)}
              className="w-full rounded-xl border border-ivory/15 bg-midnight px-3 py-2.5 text-sm text-ivory"
            >
              <option value="all">All Durations</option>
              <option value="short">Up to 6 Days</option>
              <option value="extended">7+ Days</option>
            </select>
          </div>

          <div>
            <label htmlFor="grp-sort" className="mb-1.5 block font-tech text-[10px] text-gold">
              Sort By
            </label>
            <select
              id="grp-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'date' | 'price-asc' | 'seats')}
              className="w-full rounded-xl border border-ivory/15 bg-midnight px-3 py-2.5 text-sm text-ivory"
            >
              <option value="date">Earliest Departure</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="seats">Most Seats Remaining</option>
            </select>
          </div>
        </div>

        {/* Cards */}
        {filtered.length === 0 ? (
          <div className="mt-10">
            <EmptyState
              icon={<Users className="h-7 w-7" />}
              title="No matching departures"
              description="Reset your destination or month filter to view all sample group departure batches."
              actionLabel="Reset Filters"
              onAction={() => {
                setDestFilter('All');
                setMonthFilter('All');
                setDurationFilter('all');
              }}
            />
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            {filtered.map((tour) => {
              const remaining = tour.seatCapacity - tour.seatsUsed;
              const pctUsed = Math.round((tour.seatsUsed / tour.seatCapacity) * 100);
              const isExpanded = expandedId === tour.id;

              return (
                <div
                  key={tour.id}
                  className="overflow-hidden rounded-3xl border border-ivory/12 bg-cinema-card shadow-cinema"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="relative min-h-[220px] lg:col-span-4">
                      <SafeImage
                        src={tour.image}
                        alt={tour.title}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute left-4 top-4">
                        <Badge variant={remaining <= 5 ? 'amber' : 'emerald'}>
                          {remaining} seats left (Demo)
                        </Badge>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between p-6 lg:col-span-8">
                      <div>
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <p className="flex items-center gap-1.5 font-tech text-[10px] text-gold">
                              <MapPin className="h-3 w-3" /> {tour.destination} • Departs from{' '}
                              {tour.departureCity}
                            </p>
                            <h2 className="mt-1 font-display text-3xl uppercase text-ivory">
                              {tour.title}
                            </h2>
                          </div>

                          <div className="text-right">
                            <span className="block font-tech text-[9px] text-muted-grey">
                              Sample Fare
                            </span>
                            <PriceDisplay
                              amountInr={tour.priceInr}
                              suffix="/ person"
                              className="font-display text-3xl font-bold text-gold"
                            />
                          </div>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-5 text-xs text-slate-mist">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-4 w-4 text-gold" />
                            Departure: <strong className="text-ivory">{formatReadableDate(tour.departureDate)}</strong>
                          </span>
                          <span>
                            Duration: <strong className="text-ivory">{tour.nights} Nights / {tour.days} Days</strong>
                          </span>
                          <span>
                            Batch Capacity: <strong className="text-ivory">{tour.seatsUsed}/{tour.seatCapacity}</strong>
                          </span>
                        </div>

                        {/* Seat Availability Progress Bar */}
                        <div className="mt-4">
                          <div className="mb-1 flex justify-between text-[11px] text-muted-grey">
                            <span>Demo Batch Fill ({pctUsed}%)</span>
                            <span className="text-gold">{remaining} Seats Remaining</span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-midnight">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-gold-deep via-gold to-amber-300"
                              style={{ width: `${pctUsed}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ivory/10 pt-4">
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : tour.id)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-gold hover:underline"
                        >
                          <span>{isExpanded ? 'Hide Highlights' : 'Expand Highlights'}</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                          />
                        </button>

                        <div className="flex flex-wrap gap-3">
                          <Link to={`/packages/${tour.packageSlug}`}>
                            <Button variant="outline" size="sm">
                              Package Details
                            </Button>
                          </Link>
                          <Link
                            to={`/enquiry?destination=${encodeURIComponent(
                              tour.destination,
                            )}&package=${encodeURIComponent(tour.title)}`}
                          >
                            <Button size="sm">Enquire for Batch</Button>
                          </Link>
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="mt-4 rounded-2xl border border-ivory/10 bg-midnight/75 p-4">
                          <span className="font-tech text-[10px] text-gold">Included Batch Highlights</span>
                          <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3 text-xs text-slate-mist">
                            {tour.highlights.map((h) => (
                              <li key={h} className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                                {h}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
