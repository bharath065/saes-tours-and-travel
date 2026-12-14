import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  Bus,
  Check,
  Clock,
  Compass,
  Globe,
  Heart,
  Hotel,
  Info,
  MapPin,
  Share2,
  Sparkles,
  Users,
  XCircle,
} from 'lucide-react';
import { useCatalogStore } from '@/stores/catalog';
import { useWishlistStore } from '@/stores/wishlist';
import { SEO } from '@/components/common/SEO';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PriceDisplay, StarRating } from '@/components/ui/DisplayUtils';
import { EmptyState, SafeImage } from '@/components/ui/Feedback';
import { ItineraryTimeline } from '@/components/packages/ItineraryTimeline';
import { EnquiryForm } from '@/components/enquiry/EnquiryForm';
import { PackageCard } from '@/components/packages/PackageCard';
import { addDaysIso } from '@/utils/storage';

export const PackageDetail: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const packages = useCatalogStore((s) => s.packages);
  const { savedIds, toggle } = useWishlistStore();

  const pkg = packages.find((p) => p.slug === slug);

  if (!pkg) {
    return (
      <div className="bg-obsidian px-4 pb-20 pt-32 text-ivory">
        <SEO title="Package Not Found" noIndex />
        <div className="mx-auto max-w-2xl">
          <EmptyState
            icon={<Compass className="h-7 w-7" />}
            title="Package Not Found"
            description="The requested holiday package could not be located in our current demo catalogue."
            actionLabel="Browse All Packages"
            onAction={() => navigate('/packages')}
          />
        </div>
      </div>
    );
  }

  const isSaved = savedIds.includes(pkg.id);
  const related = packages.filter((p) => p.id !== pkg.id).slice(0, 3);

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        toast.success('Package link copied to clipboard.');
        return;
      }
    } catch {
      // fallback below
    }
    toast.success('Share URL ready: ' + url);
  };

  const handleBookNow = () => {
    const params = new URLSearchParams({
      type: 'package',
      name: pkg.title,
      price: String(pkg.priceInr),
      route: `${pkg.destination}, ${pkg.country}`,
      date: addDaysIso(30),
      travellers: '2',
    });
    navigate(`/booking?${params.toString()}`);
  };

  return (
    <div className="bg-obsidian pb-20 text-ivory">
      <SEO
        title={`${pkg.title} — ${pkg.destination}`}
        description={pkg.overview}
        path={`/packages/${pkg.slug}`}
        image={pkg.coverImage}
      />

      {/* Hero Cover */}
      <section className="relative flex min-h-[68vh] items-end overflow-hidden pt-[72px]">
        <SafeImage
          src={pkg.coverImage}
          alt={`${pkg.title} — ${pkg.destination}`}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-obsidian/40" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-12 sm:px-6 lg:px-10">
          <Link
            to="/packages"
            className="mb-5 inline-flex items-center gap-2 text-xs font-medium text-gold hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Packages
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="gold">{pkg.category}</Badge>
            {pkg.trending && <Badge variant="emerald">Trending</Badge>}
            <Badge variant="slate">
              <Clock className="h-3 w-3" /> {pkg.durationLabel}
            </Badge>
          </div>

          <p className="mt-3 flex items-center gap-1.5 font-tech text-xs text-gold">
            <MapPin className="h-3.5 w-3.5" />
            {pkg.destination} • {pkg.country}
          </p>

          <h1 className="mt-1 font-display text-4xl font-bold uppercase leading-tight text-ivory sm:text-6xl">
            {pkg.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-6">
            <StarRating rating={pkg.rating} reviewCount={pkg.reviewCount} size="md" />
            <div>
              <span className="text-xs text-muted-grey">Starting From </span>
              <PriceDisplay
                amountInr={pkg.priceInr}
                suffix="/ person"
                showIllustrativeNote
                className="font-display text-3xl font-bold text-gold"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button size="lg" onClick={handleBookNow}>
              Book Demo Package
            </Button>
            <a href="#package-enquiry">
              <Button variant="outline" size="lg">
                Enquire Now
              </Button>
            </a>
            <button
              type="button"
              onClick={() => {
                const added = toggle(pkg.id);
                toast.success(added ? 'Saved to wishlist' : 'Removed from wishlist');
              }}
              aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-3 text-xs font-medium transition ${
                isSaved
                  ? 'border-gold bg-gold text-obsidian'
                  : 'border-ivory/30 bg-obsidian/50 text-ivory hover:border-gold hover:text-gold'
              }`}
            >
              <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              aria-label="Share package link"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/30 bg-obsidian/50 px-4 py-3 text-xs font-medium text-ivory transition hover:border-gold hover:text-gold"
            >
              <Share2 className="h-4 w-4" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10">
        {/* Quick Facts Bar */}
        <div className="grid grid-cols-2 gap-4 rounded-3xl border border-ivory/10 bg-cinema-card p-6 sm:grid-cols-3 lg:grid-cols-6">
          <div>
            <span className="flex items-center gap-1.5 font-tech text-[9px] text-gold">
              <Hotel className="h-3.5 w-3.5" /> Accommodation
            </span>
            <p className="mt-1.5 text-xs text-ivory">{pkg.accommodation}</p>
          </div>
          <div>
            <span className="flex items-center gap-1.5 font-tech text-[9px] text-gold">
              <Bus className="h-3.5 w-3.5" /> Transport
            </span>
            <p className="mt-1.5 text-xs text-ivory">{pkg.transportation}</p>
          </div>
          <div>
            <span className="flex items-center gap-1.5 font-tech text-[9px] text-gold">
              <Users className="h-3.5 w-3.5" /> Group Size
            </span>
            <p className="mt-1.5 text-xs text-ivory">
              {pkg.groupSizeMin} – {pkg.groupSizeMax} travellers
            </p>
          </div>
          <div>
            <span className="flex items-center gap-1.5 font-tech text-[9px] text-gold">
              <Globe className="h-3.5 w-3.5" /> Languages
            </span>
            <p className="mt-1.5 text-xs text-ivory">{pkg.languages.join(', ')}</p>
          </div>
          <div>
            <span className="flex items-center gap-1.5 font-tech text-[9px] text-gold">
              <MapPin className="h-3.5 w-3.5" /> Departures
            </span>
            <p className="mt-1.5 text-xs text-ivory">{pkg.departureCities.join(', ')}</p>
          </div>
          <div>
            <span className="flex items-center gap-1.5 font-tech text-[9px] text-gold">
              <Clock className="h-3.5 w-3.5" /> Duration
            </span>
            <p className="mt-1.5 text-xs text-ivory">{pkg.durationLabel}</p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left 7 cols */}
          <div className="space-y-12 lg:col-span-7">
            <div>
              <p className="font-tech text-[10px] text-gold">OVERVIEW</p>
              <h2 className="mt-2 font-display text-3xl uppercase text-ivory">
                Journey Experience
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-mist">{pkg.overview}</p>
            </div>

            <div>
              <p className="font-tech text-[10px] text-gold">HIGHLIGHTS</p>
              <h3 className="mt-2 font-display text-2xl uppercase text-ivory">
                What Makes This Trip Special
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {pkg.highlights.map((hl) => (
                  <div
                    key={hl}
                    className="flex items-start gap-2.5 rounded-2xl border border-ivory/10 bg-cinema-card/70 p-4 text-sm text-ivory"
                  >
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="font-tech text-[10px] text-gold">DAY-BY-DAY PLAN</p>
              <h3 className="mt-2 mb-4 font-display text-2xl uppercase text-ivory">
                Sample Itinerary
              </h3>
              <ItineraryTimeline days={pkg.itinerary} />
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-3xl border border-emerald-400/20 bg-emerald-500/5 p-6">
                <h3 className="font-display text-xl uppercase text-emerald-300">Inclusions</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-mist">
                  {pkg.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-rose-400/20 bg-rose-500/5 p-6">
                <h3 className="font-display text-xl uppercase text-rose-300">Exclusions</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-mist">
                  {pkg.exclusions.map((exc) => (
                    <li key={exc} className="flex items-start gap-2">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Notes & Tags */}
            <div className="rounded-3xl border border-ivory/10 bg-cinema-card/70 p-6">
              <div className="flex items-center gap-2 font-tech text-[10px] text-gold">
                <Info className="h-3.5 w-3.5" /> Travel Information &amp; Notes
              </div>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-mist">
                {pkg.importantNotes.map((n) => (
                  <li key={n}>• {n}</li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {pkg.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-ivory/15 bg-midnight px-3 py-1 text-[11px] text-muted-grey"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right 5 cols: Shared Enquiry Panel */}
          <div id="package-enquiry" className="lg:col-span-5">
            <div className="sticky top-24">
              <p className="font-tech text-[10px] text-gold">CUSTOMISE OR ENQUIRE</p>
              <h3 className="mt-1 mb-4 font-display text-3xl uppercase text-ivory">
                Plan This Trip With SAES
              </h3>
              <EnquiryForm defaultDestination={pkg.destination} defaultPackage={pkg.title} />
            </div>
          </div>
        </div>

        {/* Related Packages */}
        {related.length > 0 && (
          <section className="mt-20 border-t border-ivory/10 pt-14">
            <p className="font-tech text-[10px] text-gold">MORE CURATED JOURNEYS</p>
            <h2 className="mt-1 mb-8 font-display text-3xl uppercase text-ivory">
              Related Packages
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <PackageCard key={item.id} pkg={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
