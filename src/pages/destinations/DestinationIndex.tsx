import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Compass,
  Globe2,
  MapPin,
  Search,
  Sparkles,
} from 'lucide-react';
import { MOCK_DESTINATIONS } from '@/services/mock/destinations';
import type { Continent, Destination } from '@/types';
import { SEO } from '@/components/common/SEO';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState, SafeImage } from '@/components/ui/Feedback';
import { Tabs } from '@/components/ui/Interactive';
import { useCatalogStore } from '@/stores/catalog';

const REGIONS: Array<'All' | Continent> = [
  'All',
  'Asia',
  'Europe',
  'Middle East',
  'Africa',
  'North America',
  'South America',
  'Oceania',
];

const DestinationDetailView: React.FC<{ dest: Destination }> = ({ dest }) => {
  const packages = useCatalogStore((s) => s.packages);
  const matchingCount = packages.filter(
    (p) =>
      p.destinationSlug === dest.slug ||
      p.destination.toLowerCase().includes(dest.name.toLowerCase()),
  ).length;

  return (
    <div className="bg-obsidian text-ivory">
      <SEO
        title={`${dest.name}, ${dest.country} — Destination Guide`}
        description={dest.description}
        path={`/destinations/${dest.slug}`}
        image={dest.heroImage}
      />

      {/* Cinematic Hero */}
      <section className="relative flex min-h-[68vh] items-end overflow-hidden pt-[72px]">
        <SafeImage
          src={dest.heroImage}
          alt={`${dest.name}, ${dest.country}`}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-obsidian/40" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-12 sm:px-6 lg:px-10">
          <Link
            to="/destinations"
            className="mb-5 inline-flex items-center gap-2 text-xs font-medium text-gold hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to All Destinations
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="gold">{dest.continent}</Badge>
            <Badge variant="slate">{dest.isDomestic ? 'Domestic India' : 'International'}</Badge>
          </div>
          <p className="mt-3 font-tech text-xs text-gold">
            {dest.region} • {dest.country}
          </p>
          <h1 className="mt-1 font-display text-5xl font-bold uppercase tracking-tight text-ivory sm:text-7xl">
            {dest.name}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-mist sm:text-lg">{dest.tagline}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link to={`/enquiry?destination=${encodeURIComponent(dest.name)}`}>
              <Button size="lg" icon={<Compass className="h-4 w-4" />}>
                Plan a Trip to {dest.name}
              </Button>
            </Link>
            <Link to={`/packages?destination=${encodeURIComponent(dest.name)}`}>
              <Button variant="outline" size="lg" icon={<ArrowRight className="h-4 w-4" />} iconPosition="right">
                Browse Packages ({matchingCount || dest.packageCount})
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Editorial Content */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <div>
              <p className="font-tech text-[10px] text-gold">DESTINATION OVERVIEW</p>
              <h2 className="mt-2 font-display text-3xl uppercase text-ivory">
                About {dest.name}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-mist">{dest.description}</p>
            </div>

            <div>
              <p className="font-tech text-[10px] text-gold">MUST-VISIT HIGHLIGHTS</p>
              <h3 className="mt-2 font-display text-2xl uppercase text-ivory">Popular Places</h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {dest.popularPlaces.map((place) => (
                  <span
                    key={place}
                    className="inline-flex items-center gap-1.5 rounded-full border border-ivory/15 bg-cinema-card px-4 py-2 text-sm text-ivory"
                  >
                    <MapPin className="h-3.5 w-3.5 text-gold" />
                    {place}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="font-tech text-[10px] text-gold">SIGNATURE EXPERIENCES</p>
              <h3 className="mt-2 font-display text-2xl uppercase text-ivory">Things To Do</h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {dest.thingsToDo.map((activity) => (
                  <div
                    key={activity}
                    className="flex items-start gap-3 rounded-2xl border border-ivory/10 bg-cinema-card/75 p-4"
                  >
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span className="text-sm text-slate-mist">{activity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Quick Information Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-3xl border border-ivory/12 bg-cinema-card p-6 shadow-cinema">
              <p className="font-tech text-[10px] text-gold">TRAVELLER ESSENTIALS</p>
              <h3 className="mt-1 font-display text-2xl uppercase text-ivory">Quick Facts</h3>

              <dl className="mt-5 space-y-4 divide-y divide-ivory/10 text-sm">
                <div className="flex justify-between gap-4 pt-2">
                  <dt className="text-muted-grey">Country / Region</dt>
                  <dd className="font-medium text-ivory text-right">{dest.country}</dd>
                </div>
                <div className="flex justify-between gap-4 pt-3">
                  <dt className="text-muted-grey">Best Travel Time</dt>
                  <dd className="font-medium text-gold text-right">{dest.bestTime}</dd>
                </div>
                <div className="flex justify-between gap-4 pt-3">
                  <dt className="text-muted-grey">Local Currency</dt>
                  <dd className="font-medium text-ivory text-right">{dest.currency}</dd>
                </div>
                <div className="flex justify-between gap-4 pt-3">
                  <dt className="text-muted-grey">Languages</dt>
                  <dd className="font-medium text-ivory text-right">{dest.language}</dd>
                </div>
                <div className="flex justify-between gap-4 pt-3">
                  <dt className="text-muted-grey">Time Zone</dt>
                  <dd className="font-medium text-ivory text-right">{dest.timezone}</dd>
                </div>
                <div className="flex justify-between gap-4 pt-3">
                  <dt className="text-muted-grey">Sample Packages</dt>
                  <dd className="font-medium text-gold text-right">
                    {matchingCount || dest.packageCount} available
                  </dd>
                </div>
              </dl>

              <div className="mt-6 space-y-3">
                <Link to={`/enquiry?destination=${encodeURIComponent(dest.name)}`} className="block">
                  <Button className="w-full">Request Custom Quote (Demo)</Button>
                </Link>
                {!dest.isDomestic && (
                  <Link to="/visa" className="block">
                    <Button variant="outline" className="w-full">
                      Check Visa Guidance
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export const DestinationIndex: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [scopeFilter, setScopeFilter] = useState<'all' | 'domestic' | 'international'>('all');

  const decodedSlug = slug ? decodeURIComponent(slug) : '';

  // Check if slug is a continent filter
  const matchedRegion = REGIONS.find(
    (r) => r !== 'All' && r.toLowerCase() === decodedSlug.toLowerCase(),
  );

  // Check if slug is an exact destination
  const matchedDestination = !matchedRegion
    ? MOCK_DESTINATIONS.find((d) => d.slug.toLowerCase() === decodedSlug.toLowerCase())
    : undefined;

  const [selectedRegion, setSelectedRegion] = useState<'All' | Continent>(
    matchedRegion || 'All',
  );

  const activeRegion = matchedRegion || selectedRegion;

  const filteredDestinations = useMemo(() => {
    return MOCK_DESTINATIONS.filter((dest) => {
      if (activeRegion !== 'All' && dest.continent !== activeRegion) return false;
      if (scopeFilter === 'domestic' && !dest.isDomestic) return false;
      if (scopeFilter === 'international' && dest.isDomestic) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          dest.name.toLowerCase().includes(q) ||
          dest.country.toLowerCase().includes(q) ||
          dest.tagline.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeRegion, scopeFilter, searchQuery]);

  // If a valid destination slug was passed, render detail view
  if (matchedDestination) {
    return <DestinationDetailView dest={matchedDestination} />;
  }

  const invalidSlugProvided = Boolean(decodedSlug && !matchedRegion && !matchedDestination);

  return (
    <div className="bg-obsidian pb-20 pt-28 text-ivory">
      <SEO
        title={activeRegion === 'All' ? 'Destinations Explorer' : `${activeRegion} Destinations`}
        path={decodedSlug ? `/destinations/${decodedSlug}` : '/destinations'}
      />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {invalidSlugProvided && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-sm text-amber-200">
            <span>
              We couldn’t locate a destination named <strong>“{decodedSlug}”</strong>. Showing our full destination atlas instead.
            </span>
            <Button size="sm" variant="outline" onClick={() => navigate('/destinations')}>
              Clear Route
            </Button>
          </div>
        )}

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-tech text-[11px] text-gold">SAES DESTINATION ATLAS</p>
            <h1 className="mt-2 font-display text-5xl font-bold uppercase tracking-tight text-ivory sm:text-6xl">
              Explore Destinations
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-mist sm:text-base">
              Browse Indian domestic retreats and international escapes across 7 continents.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search destination or country..."
                aria-label="Search destinations"
                className="w-64 rounded-full border border-ivory/15 bg-cinema-card py-2.5 pl-10 pr-4 text-sm text-ivory placeholder:text-muted-grey focus:border-gold focus:outline-none"
              />
            </div>

            <select
              aria-label="Filter domestic or international"
              value={scopeFilter}
              onChange={(e) => setScopeFilter(e.target.value as 'all' | 'domestic' | 'international')}
              className="rounded-full border border-ivory/15 bg-cinema-card px-4 py-2.5 text-xs text-ivory focus:border-gold focus:outline-none"
            >
              <option value="all">All Regions</option>
              <option value="domestic">India (Domestic)</option>
              <option value="international">International</option>
            </select>
          </div>
        </div>

        {/* Continent Tabs */}
        <div className="mt-8">
          <Tabs
            activeId={activeRegion}
            onChange={(id) => {
              setSelectedRegion(id as 'All' | Continent);
              if (decodedSlug) navigate('/destinations');
            }}
            tabs={REGIONS.map((r) => ({
              id: r,
              label: r,
              count:
                r === 'All'
                  ? MOCK_DESTINATIONS.length
                  : MOCK_DESTINATIONS.filter((d) => d.continent === r).length,
            }))}
          />
        </div>

        {/* Destinations Grid */}
        {filteredDestinations.length === 0 ? (
          <div className="mt-12">
            <EmptyState
              icon={<Globe2 className="h-7 w-7" />}
              title="No matching destinations"
              description="Try clearing your search filter or switching to another continent."
              actionLabel="Reset Filters"
              onAction={() => {
                setSearchQuery('');
                setScopeFilter('all');
                setSelectedRegion('All');
              }}
            />
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDestinations.map((dest) => (
              <Link
                key={dest.id}
                to={`/destinations/${dest.slug}`}
                className="group overflow-hidden rounded-3xl border border-ivory/10 bg-cinema-card shadow-cinema transition-all duration-300 hover:-translate-y-1 hover:border-gold/50"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <SafeImage
                    src={dest.heroImage}
                    alt={`${dest.name}, ${dest.country}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cinema-card via-cinema-card/20 to-transparent" />
                  <div className="absolute left-4 top-4 flex gap-2">
                    <Badge variant="gold">{dest.continent}</Badge>
                  </div>
                </div>

                <div className="p-6">
                  <p className="font-tech text-[10px] text-gold">{dest.country}</p>
                  <h2 className="mt-1 font-display text-3xl uppercase text-ivory transition-colors group-hover:text-gold">
                    {dest.name}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-mist">{dest.tagline}</p>

                  <div className="mt-5 flex items-center justify-between border-t border-ivory/10 pt-4 text-xs text-muted-grey">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-gold" /> {dest.bestTime}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-gold">
                      <Clock className="h-3.5 w-3.5" /> {dest.packageCount} Packages →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
