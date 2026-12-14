import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Anchor,
  ArrowRight,
  Building2,
  Bus,
  Clock,
  Filter,
  Plane,
  SlidersHorizontal,
  Train,
  X,
} from 'lucide-react';
import {
  MOCK_BUSES,
  MOCK_CRUISES,
  MOCK_FLIGHTS,
  MOCK_HOTELS,
  MOCK_TRAINS,
} from '@/services/mock/search';
import type { SearchServiceType } from '@/types';
import { SEO } from '@/components/common/SEO';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PriceDisplay, StarRating } from '@/components/ui/DisplayUtils';
import { EmptyState, SafeImage } from '@/components/ui/Feedback';
import { Tabs } from '@/components/ui/Interactive';
import { formatInrExact } from '@/utils/currency';
import { addDaysIso, formatReadableDate } from '@/utils/storage';

type SupportedSearchTab = 'flights' | 'hotels' | 'trains' | 'buses' | 'cruises';
type SortKey = 'price-asc' | 'rating-desc' | 'duration-asc';

export const SearchResults: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const rawType = (searchParams.get('type') || 'flights') as SearchServiceType;
  const activeTab: SupportedSearchTab =
    rawType === 'hotels' || rawType === 'trains' || rawType === 'buses' || rawType === 'cruises'
      ? rawType
      : 'flights';

  const fromParam = searchParams.get('from') || '';
  const toParam = searchParams.get('to') || '';
  const dateParam = searchParams.get('date') || addDaysIso(14);
  const destParam = searchParams.get('destination') || '';
  const checkInParam = searchParams.get('checkIn') || addDaysIso(14);
  const checkOutParam = searchParams.get('checkOut') || addDaysIso(18);
  const travellersParam = searchParams.get('travellers') || searchParams.get('guests') || '2';
  const roomsParam = searchParams.get('rooms') || '1';
  const monthParam = searchParams.get('month') || '';

  const [maxPrice, setMaxPrice] = useState<number>(100000);
  const [stopsFilter, setStopsFilter] = useState<'any' | '0' | '1' | '2'>('any');
  const [sortBy, setSortBy] = useState<SortKey>('price-asc');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const handleTabChange = (nextTab: string) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('type', nextTab);
    setSearchParams(nextParams);
  };

  // Filtered & sorted datasets for all 5 search result services
  const flights = useMemo(() => {
    return MOCK_FLIGHTS.filter((f) => {
      if (f.priceInr > maxPrice) return false;
      if (stopsFilter !== 'any' && f.stops !== Number(stopsFilter)) return false;
      if (fromParam && !f.from.toLowerCase().includes(fromParam.toLowerCase())) {
        // Keep demo discoverable if user types a custom city not in 6 mock rows
        const anyMatch = MOCK_FLIGHTS.some((x) =>
          x.from.toLowerCase().includes(fromParam.toLowerCase()),
        );
        if (anyMatch) return false;
      }
      if (toParam) {
        const anyMatch = MOCK_FLIGHTS.some((x) =>
          x.to.toLowerCase().includes(toParam.toLowerCase()),
        );
        if (anyMatch && !f.to.toLowerCase().includes(toParam.toLowerCase())) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'rating-desc') return b.rating - a.rating;
      if (sortBy === 'duration-asc') return a.durationMinutes - b.durationMinutes;
      return a.priceInr - b.priceInr;
    });
  }, [maxPrice, stopsFilter, fromParam, toParam, sortBy]);

  const hotels = useMemo(() => {
    return MOCK_HOTELS.filter((h) => {
      if (h.pricePerNightInr > maxPrice) return false;
      if (destParam) {
        const anyMatch = MOCK_HOTELS.some((x) =>
          x.location.toLowerCase().includes(destParam.toLowerCase()),
        );
        if (anyMatch && !h.location.toLowerCase().includes(destParam.toLowerCase())) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'rating-desc') return b.rating - a.rating;
      return a.pricePerNightInr - b.pricePerNightInr;
    });
  }, [maxPrice, destParam, sortBy]);

  const trains = useMemo(() => {
    return MOCK_TRAINS.filter((t) => t.priceInr <= maxPrice).sort((a, b) => {
      if (sortBy === 'rating-desc') return b.rating - a.rating;
      if (sortBy === 'duration-asc') return a.durationMinutes - b.durationMinutes;
      return a.priceInr - b.priceInr;
    });
  }, [maxPrice, sortBy]);

  const buses = useMemo(() => {
    return MOCK_BUSES.filter((b) => b.priceInr <= maxPrice).sort((a, b) => {
      if (sortBy === 'rating-desc') return b.rating - a.rating;
      if (sortBy === 'duration-asc') return a.durationMinutes - b.durationMinutes;
      return a.priceInr - b.priceInr;
    });
  }, [maxPrice, sortBy]);

  const cruises = useMemo(() => {
    return MOCK_CRUISES.filter((c) => {
      if (c.priceInr > maxPrice) return false;
      if (destParam) {
        const anyMatch = MOCK_CRUISES.some(
          (x) =>
            x.fromPort.toLowerCase().includes(destParam.toLowerCase()) ||
            x.itineraryTitle.toLowerCase().includes(destParam.toLowerCase()),
        );
        if (
          anyMatch &&
          !c.fromPort.toLowerCase().includes(destParam.toLowerCase()) &&
          !c.itineraryTitle.toLowerCase().includes(destParam.toLowerCase())
        ) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'rating-desc') return b.rating - a.rating;
      if (sortBy === 'duration-asc') return a.durationMinutes - b.durationMinutes;
      return a.priceInr - b.priceInr;
    });
  }, [maxPrice, destParam, sortBy]);

  const startDemoBooking = (payload: {
    type: SupportedSearchTab;
    name: string;
    price: number;
    route: string;
    date: string;
    returnDate?: string;
    payAtProperty?: number;
    refundableDiff?: number;
  }) => {
    const params = new URLSearchParams({
      type: payload.type,
      name: payload.name,
      price: String(payload.price),
      route: payload.route,
      date: payload.date,
      travellers: travellersParam,
    });
    if (payload.returnDate) params.set('returnDate', payload.returnDate);
    if (payload.payAtProperty) params.set('payAtProperty', String(payload.payAtProperty));
    if (payload.refundableDiff) params.set('refundableDiff', String(payload.refundableDiff));
    navigate(`/booking?${params.toString()}`);
  };

  const FilterSidebar = (
    <div className="space-y-6 rounded-3xl border border-ivory/10 bg-cinema-card p-6">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-display text-xl uppercase text-ivory">
          <Filter className="h-4 w-4 text-gold" /> Refine Results
        </h2>
        <button
          type="button"
          onClick={() => {
            setMaxPrice(100000);
            setStopsFilter('any');
            setSortBy('price-asc');
          }}
          className="text-xs text-gold hover:underline"
        >
          Reset
        </button>
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="font-tech text-[10px] text-gold">Max Price</span>
          <span className="font-mono text-ivory">{formatInrExact(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={1000}
          max={100000}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Maximum result price"
          className="w-full accent-gold"
        />
      </div>

      {activeTab === 'flights' && (
        <div>
          <span className="mb-2 block font-tech text-[10px] text-gold">Flight Stops</span>
          <div className="space-y-2 text-xs">
            {[
              { id: 'any', label: 'Any stops' },
              { id: '0', label: 'Non-stop only' },
              { id: '1', label: '1 Stop' },
              { id: '2', label: '2 Stops' },
            ].map((opt) => (
              <label key={opt.id} className="flex cursor-pointer items-center gap-2 text-slate-mist">
                <input
                  type="radio"
                  name="flight-stops"
                  checked={stopsFilter === opt.id}
                  onChange={() => setStopsFilter(opt.id as 'any' | '0' | '1' | '2')}
                  className="accent-gold"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-2xl border border-gold/25 bg-gold/10 p-3.5 text-[11px] leading-relaxed text-gold">
        Illustrative Demonstration Inventory: Results are local sample schedules and rates, not live airline, IRCTC, hotel, bus, or cruise GDS feeds.
      </div>
    </div>
  );

  return (
    <div className="bg-obsidian pb-20 pt-28 text-ivory">
      <SEO title={`Search ${activeTab.toUpperCase()} Results`} path="/search" />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header Summary Preserved from URL */}
        <div className="flex flex-col justify-between gap-4 border-b border-ivory/10 pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-tech text-[10px] text-gold">MULTI-SERVICE SEARCH RESULTS (DEMO)</p>
            <h1 className="mt-1 font-display text-4xl font-bold uppercase text-ivory sm:text-5xl">
              {activeTab === 'hotels'
                ? `Stays ${destParam ? `in ${destParam}` : ''}`
                : activeTab === 'cruises'
                  ? `Cruise Voyages ${destParam ? `— ${destParam}` : ''}`
                  : `${fromParam || 'India'} → ${toParam || 'Popular Hubs'}`}
            </h1>
            <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted-grey">
              {activeTab === 'hotels' ? (
                <>
                  <span>Check-in: <strong className="text-ivory">{formatReadableDate(checkInParam)}</strong></span>
                  <span>• Check-out: <strong className="text-ivory">{formatReadableDate(checkOutParam)}</strong></span>
                  <span>• Rooms: <strong className="text-ivory">{roomsParam}</strong></span>
                  <span>• Guests: <strong className="text-ivory">{travellersParam}</strong></span>
                </>
              ) : (
                <>
                  <span>Date: <strong className="text-ivory">{formatReadableDate(dateParam)}</strong></span>
                  <span>• Travellers: <strong className="text-ivory">{travellersParam}</strong></span>
                  {monthParam && <span>• Month: <strong className="text-ivory">{monthParam}</strong></span>}
                </>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-ivory/20 bg-cinema-card px-4 py-2 text-xs text-ivory lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4 text-gold" /> Filters
            </button>
            <select
              aria-label="Sort search results"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="rounded-full border border-ivory/20 bg-cinema-card px-4 py-2.5 text-xs text-ivory focus:border-gold focus:outline-none"
            >
              <option value="price-asc">Price: Low to High</option>
              <option value="rating-desc">Rating: High to Low</option>
              {activeTab !== 'hotels' && <option value="duration-asc">Duration: Shortest First</option>}
            </select>
          </div>
        </div>

        {/* Service Tabs */}
        <div className="mt-6">
          <Tabs
            activeId={activeTab}
            onChange={handleTabChange}
            tabs={[
              { id: 'flights', label: 'Flights', count: flights.length, icon: <Plane className="h-4 w-4" /> },
              { id: 'hotels', label: 'Hotels', count: hotels.length, icon: <Building2 className="h-4 w-4" /> },
              { id: 'trains', label: 'Trains', count: trains.length, icon: <Train className="h-4 w-4" /> },
              { id: 'buses', label: 'Buses', count: buses.length, icon: <Bus className="h-4 w-4" /> },
              { id: 'cruises', label: 'Cruises', count: cruises.length, icon: <Anchor className="h-4 w-4" /> },
            ]}
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="hidden lg:block lg:col-span-3">{FilterSidebar}</aside>

          <div className="space-y-4 lg:col-span-9">
            {/* Flights */}
            {activeTab === 'flights' &&
              (flights.length === 0 ? (
                <EmptyState
                  icon={<Plane className="h-7 w-7" />}
                  title="No sample flights match"
                  description="Increase max price or allow connecting flights."
                  actionLabel="Reset Filters"
                  onAction={() => {
                    setMaxPrice(100000);
                    setStopsFilter('any');
                  }}
                />
              ) : (
                flights.map((f) => (
                  <div
                    key={f.id}
                    className="flex flex-col justify-between gap-5 rounded-3xl border border-ivory/10 bg-cinema-card p-6 sm:flex-row sm:items-center hover:border-gold/45 transition-colors"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <Badge variant="gold">{f.airline}</Badge>
                        <span className="font-mono text-xs text-muted-grey">{f.flightNumber}</span>
                        <span className="text-xs text-slate-mist">• {f.cabinClass}</span>
                      </div>
                      <div className="flex items-center gap-4 text-xl font-semibold text-ivory">
                        <span>{f.departureTime}</span>
                        <span className="text-xs font-normal text-muted-grey">
                          ─── {f.durationLabel} ({f.stops === 0 ? 'Non-stop' : `${f.stops} stop`}) ───
                        </span>
                        <span>{f.arrivalTime}</span>
                      </div>
                      <p className="text-xs text-slate-mist">
                        {f.from} → {f.to}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-6 sm:flex-col sm:items-end">
                      <div className="text-right">
                        <PriceDisplay
                          amountInr={f.priceInr}
                          suffix="/ pax"
                          className="font-display text-3xl font-bold text-gold"
                        />
                        <div className="mt-1">
                          <StarRating rating={f.rating} />
                        </div>
                      </div>
                      <Button
                        size="sm"
                        icon={<ArrowRight className="h-3.5 w-3.5" />}
                        iconPosition="right"
                        onClick={() =>
                          startDemoBooking({
                            type: 'flights',
                            name: `${f.airline} ${f.flightNumber}`,
                            price: f.priceInr,
                            route: `${f.from} → ${f.to}`,
                            date: dateParam,
                          })
                        }
                      >
                        Book Demo
                      </Button>
                    </div>
                  </div>
                ))
              ))}

            {/* Hotels */}
            {activeTab === 'hotels' &&
              (hotels.length === 0 ? (
                <EmptyState
                  icon={<Building2 className="h-7 w-7" />}
                  title="No sample hotels match"
                  description="Try increasing your maximum nightly budget filter."
                  actionLabel="Reset Price"
                  onAction={() => setMaxPrice(100000)}
                />
              ) : (
                hotels.map((h) => (
                  <div
                    key={h.id}
                    className="grid grid-cols-1 overflow-hidden rounded-3xl border border-ivory/10 bg-cinema-card sm:grid-cols-12 hover:border-gold/45 transition-colors"
                  >
                    <div className="sm:col-span-4 min-h-[190px]">
                      <SafeImage src={h.image} alt={h.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex flex-col justify-between p-6 sm:col-span-8">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Badge variant="gold">{h.stars}★ Luxury Stay</Badge>
                          <StarRating rating={h.rating} reviewCount={h.reviewCount} />
                        </div>
                        <h3 className="mt-2 font-display text-2xl uppercase text-ivory">{h.name}</h3>
                        <p className="text-xs text-muted-grey">{h.location}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {h.amenities.map((am) => (
                            <span
                              key={am}
                              className="rounded-full border border-ivory/15 bg-midnight px-2.5 py-1 text-[11px] text-slate-mist"
                            >
                              {am}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-ivory/10 pt-4">
                        <div>
                          <PriceDisplay
                            amountInr={h.pricePerNightInr}
                            suffix="/ night"
                            className="font-display text-3xl font-bold text-gold"
                          />
                          <p className="text-[11px] text-muted-grey">
                            Est. property fee: {formatInrExact(h.payAtPropertyInr)} payable at property
                          </p>
                        </div>
                        <Button
                          onClick={() =>
                            startDemoBooking({
                              type: 'hotels',
                              name: h.name,
                              price: h.pricePerNightInr,
                              route: h.location,
                              date: checkInParam,
                              returnDate: checkOutParam,
                              payAtProperty: h.payAtPropertyInr,
                              refundableDiff: h.refundableDiffInr,
                            })
                          }
                        >
                          Select Room (Demo)
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              ))}

            {/* Trains */}
            {activeTab === 'trains' &&
              trains.map((tr) => (
                <div
                  key={tr.id}
                  className="flex flex-col justify-between gap-5 rounded-3xl border border-ivory/10 bg-cinema-card p-6 sm:flex-row sm:items-center hover:border-gold/45 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <Badge variant="gold">#{tr.number}</Badge>
                      <h3 className="font-display text-2xl uppercase text-ivory">{tr.name}</h3>
                    </div>
                    <p className="text-sm text-slate-mist">
                      {tr.from} ({tr.departureTime}) → {tr.to} ({tr.arrivalTime}) •{' '}
                      <Clock className="inline h-3.5 w-3.5 text-gold" /> {tr.durationLabel}
                    </p>
                    <div className="flex gap-2">
                      {tr.classes.map((cls) => (
                        <span
                          key={cls}
                          className="rounded-lg border border-ivory/15 bg-midnight px-2.5 py-1 font-mono text-xs text-ivory"
                        >
                          {cls}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <PriceDisplay
                      amountInr={tr.priceInr}
                      suffix="/ pax"
                      className="font-display text-3xl font-bold text-gold"
                    />
                    <Button
                      size="sm"
                      onClick={() =>
                        startDemoBooking({
                          type: 'trains',
                          name: `${tr.name} (${tr.number})`,
                          price: tr.priceInr,
                          route: `${tr.from} → ${tr.to}`,
                          date: dateParam,
                        })
                      }
                    >
                      Book Rail Demo
                    </Button>
                  </div>
                </div>
              ))}

            {/* Buses */}
            {activeTab === 'buses' &&
              buses.map((b) => (
                <div
                  key={b.id}
                  className="flex flex-col justify-between gap-5 rounded-3xl border border-ivory/10 bg-cinema-card p-6 sm:flex-row sm:items-center hover:border-gold/45 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <Badge variant="gold">{b.operator}</Badge>
                      <StarRating rating={b.rating} />
                    </div>
                    <h3 className="font-display text-xl uppercase text-ivory">{b.busType}</h3>
                    <p className="text-sm text-slate-mist">
                      {b.from} ({b.departureTime}) → {b.to} ({b.arrivalTime}) • {b.durationLabel}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {b.amenities.map((am) => (
                        <span
                          key={am}
                          className="rounded-full border border-ivory/15 bg-midnight px-2.5 py-0.5 text-[11px] text-muted-grey"
                        >
                          {am}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <PriceDisplay
                      amountInr={b.priceInr}
                      suffix="/ seat"
                      className="font-display text-3xl font-bold text-gold"
                    />
                    <Button
                      size="sm"
                      onClick={() =>
                        startDemoBooking({
                          type: 'buses',
                          name: `${b.operator} — ${b.busType}`,
                          price: b.priceInr,
                          route: `${b.from} → ${b.to}`,
                          date: dateParam,
                        })
                      }
                    >
                      Select Seats (Demo)
                    </Button>
                  </div>
                </div>
              ))}

            {/* Cruises */}
            {activeTab === 'cruises' &&
              (cruises.length === 0 ? (
                <EmptyState
                  icon={<Anchor className="h-7 w-7" />}
                  title="No sample cruises match"
                  description="Increase max price or reset destination filter to see all sample sailings."
                  actionLabel="Reset Filters"
                  onAction={() => setMaxPrice(100000)}
                />
              ) : (
                cruises.map((c) => (
                  <div
                    key={c.id}
                    className="grid grid-cols-1 overflow-hidden rounded-3xl border border-ivory/10 bg-cinema-card sm:grid-cols-12 hover:border-gold/45 transition-colors"
                  >
                    <div className="sm:col-span-4 min-h-[200px]">
                      <SafeImage src={c.image} alt={c.shipName} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex flex-col justify-between p-6 sm:col-span-8">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Badge variant="gold">{c.cruiseLine}</Badge>
                          <StarRating rating={c.rating} />
                        </div>
                        <h3 className="mt-2 font-display text-2xl uppercase text-ivory">
                          {c.itineraryTitle}
                        </h3>
                        <p className="mt-1 text-xs text-slate-mist">
                          Ship: <strong className="text-ivory">{c.shipName}</strong> • {c.durationLabel} •{' '}
                          {c.cabinType}
                        </p>
                        <p className="mt-2 text-xs text-muted-grey">
                          Ports: {c.portsOfCall.join(' → ')}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-ivory/10 pt-4">
                        <PriceDisplay
                          amountInr={c.priceInr}
                          suffix="/ guest"
                          className="font-display text-3xl font-bold text-gold"
                        />
                        <Button
                          onClick={() =>
                            startDemoBooking({
                              type: 'cruises',
                              name: `${c.cruiseLine} — ${c.itineraryTitle}`,
                              price: c.priceInr,
                              route: `${c.fromPort} Roundtrip`,
                              date: dateParam,
                            })
                          }
                        >
                          Book Cruise Demo
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              ))}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex justify-end lg:hidden" role="dialog" aria-modal="true" aria-label="Search filters">
          <div className="fixed inset-0 bg-black/75" onClick={() => setMobileFilterOpen(false)} />
          <div className="relative z-10 h-full w-80 max-w-[90vw] overflow-y-auto bg-midnight p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-lg uppercase text-ivory">Refine Results</span>
              <button
                type="button"
                aria-label="Close filter drawer"
                onClick={() => setMobileFilterOpen(false)}
                className="rounded-full p-2 text-muted-grey hover:text-ivory"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {FilterSidebar}
          </div>
        </div>
      )}
    </div>
  );
};
