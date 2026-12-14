import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Award,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Globe,
  Headphones,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Sparkles,
  Tag,
  Users,
} from 'lucide-react';
import { HeroSlideshow } from '@/components/atmosphere/HeroSlideshow';
import { CloudOverlay } from '@/components/atmosphere/CloudOverlay';
import { SearchConsole } from '@/components/search/SearchConsole';
import { InteractiveGlobe } from '@/components/globe/InteractiveGlobe';
import { PackageCard } from '@/components/packages/PackageCard';
import { AnimatedSection } from '@/components/common/AnimatedSection';
import { SEO } from '@/components/common/SEO';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PriceDisplay, StarRating } from '@/components/ui/DisplayUtils';
import { SafeImage } from '@/components/ui/Feedback';
import { MOCK_DESTINATIONS } from '@/services/mock/destinations';
import { MOCK_GROUP_DEPARTURES } from '@/services/mock/packages';
import { SAMPLE_TESTIMONIALS } from '@/services/mock/portalData';
import { useCatalogStore } from '@/stores/catalog';
import { formatReadableDate } from '@/utils/storage';

gsap.registerPlugin(ScrollTrigger);

const PACKAGE_CATEGORIES = [
  { label: 'Honeymoon', slug: 'honeymoon', desc: 'Private villas & romantic retreats', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80' },
  { label: 'Family', slug: 'family', desc: 'All-ages comfort & theme parks', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80' },
  { label: 'Educational', slug: 'educational', desc: 'STEM & heritage study tours', img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80' },
  { label: 'Cruise', slug: 'cruise', desc: 'Ocean liners & coastal voyages', img: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=800&q=80' },
  { label: 'Spiritual', slug: 'spiritual', desc: 'Sacred circuits & mindful pace', img: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80' },
  { label: 'Luxury', slug: 'luxury', desc: '5-star palaces & overwater decks', img: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80' },
  { label: 'International', slug: 'international', desc: 'Europe, Asia, Oceania & Africa', img: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=800&q=80' },
  { label: 'Corporate', slug: 'corporate', desc: 'MICE offsites & incentive galas', img: 'https://images.unsplash.com/photo-1508964942454-1a56651d54ac?auto=format&fit=crop&w=800&q=80' },
];

const EXPERIENCE_THEMES = [
  { title: 'Mountain Adventures', to: '/packages/domestic', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80', span: 'lg:col-span-6 lg:row-span-2' },
  { title: 'Beach Escapes', to: '/packages/luxury', image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80', span: 'lg:col-span-3' },
  { title: 'Cultural Journeys', to: '/packages/domestic', image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80', span: 'lg:col-span-3' },
  { title: 'Wildlife Safaris', to: '/packages/international', image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80', span: 'lg:col-span-3' },
  { title: 'Desert Expeditions', to: '/packages/family', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80', span: 'lg:col-span-3' },
  { title: 'Luxury Retreats', to: '/packages/luxury', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80', span: 'lg:col-span-4' },
  { title: 'Romantic Getaways', to: '/packages/honeymoon', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80', span: 'lg:col-span-4' },
  { title: 'Adventure Activities', to: '/packages/customised', image: 'https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=800&q=80', span: 'lg:col-span-4' },
];

const WHY_SAES_CARDS = [
  {
    icon: <Compass className="h-6 w-6" />,
    title: 'Personalised Travel Planning',
    desc: 'Every route is paced around your family, honeymoon, or executive schedule—never cookie-cutter checklists.',
  },
  {
    icon: <Sparkles className="h-6 w-6" />,
    title: 'Carefully Curated Packages',
    desc: 'Handpicked boutique hotels, vetted local drivers, and balanced sightseeing designed for comfort.',
  },
  {
    icon: <Globe className="h-6 w-6" />,
    title: 'Domestic & International Tours',
    desc: 'From Kerala backwaters and Ladakh passes to Swiss rail loops and Japanese autumn circuits.',
  },
  {
    icon: <ShieldCheck className="h-6 w-6" />,
    title: 'Expert Travel Assistance',
    desc: 'Guidance across visa documentation, forex planning, insurance options, and airport transfers.',
  },
  {
    icon: <Headphones className="h-6 w-6" />,
    title: 'Dedicated Customer Support',
    desc: 'Responsive assistance from initial quote planning through your safe return home.',
  },
  {
    icon: <HeartHandshake className="h-6 w-6" />,
    title: 'Memorable Travel Experiences',
    desc: 'Authentic cultural immersions, private sunset cruises, and dining moments you remember for decades.',
  },
];

export const HomePage: React.FC = () => {
  const { t } = useTranslation();
  const packages = useCatalogStore((s) => s.packages);
  const offers = useCatalogStore((s) => s.offers);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const pageRef = useRef<HTMLDivElement>(null);

  const featuredDestinations = MOCK_DESTINATIONS.filter((d) => d.featured).slice(0, 6);
  const trendingPackages = packages.filter((p) => p.trending).slice(0, 6);
  const featuredGroup = MOCK_GROUP_DEPARTURES[0];
  const activeOffer = offers.find((o) => o.active) || offers[0];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-parallax-img').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const currentTestimonial = SAMPLE_TESTIMONIALS[testimonialIdx];

  return (
    <div ref={pageRef} className="bg-obsidian text-ivory">
      <SEO
        title="SAES Tours & Travels — From India to Anywhere in the World"
        path="/"
      />

      {/* 1 & 2 & 3. Full-Screen Cinematic Hero + 3D Destination Carousel */}
      <HeroSlideshow />

      {/* 4. Multi-Service Travel Search Console */}
      <section aria-label="Travel search" className="relative z-30 mx-auto -mt-10 max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <SearchConsole />
      </section>

      {/* 5. Featured Destinations Section — DISCOVER THE WORLD */}
      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10">
        <AnimatedSection>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-tech text-[11px] text-gold">CURATED ATLAS</p>
              <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-ivory sm:text-6xl">
                {t('sections.discoverWorld')}
              </h2>
              <p className="mt-3 max-w-xl text-sm text-slate-mist sm:text-base">
                {t('sections.discoverSubtitle')}
              </p>
            </div>
            <Link to="/destinations">
              <Button variant="outline" icon={<ArrowRight className="h-4 w-4" />} iconPosition="right">
                Explore All Destinations
              </Button>
            </Link>
          </div>
        </AnimatedSection>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
          {featuredDestinations.map((dest, idx) => {
            const isHeroTile = idx === 0 || idx === 3;
            return (
              <Link
                key={dest.id}
                to={`/destinations/${dest.slug}`}
                className={`group relative overflow-hidden rounded-3xl border border-ivory/10 bg-cinema-card shadow-cinema ${
                  isHeroTile ? 'md:col-span-6 h-[340px] sm:h-[400px]' : 'md:col-span-3 h-[300px] sm:h-[400px]'
                }`}
              >
                <SafeImage
                  src={dest.heroImage}
                  alt={`${dest.name}, ${dest.country}`}
                  className="gsap-parallax-img h-[112%] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
                <div className="absolute left-5 top-5 flex items-center gap-2">
                  <Badge variant="gold">{dest.isDomestic ? 'India' : dest.continent}</Badge>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-tech text-[10px] text-gold">{dest.country}</p>
                  <h3 className="mt-1 font-display text-3xl uppercase tracking-wide text-ivory group-hover:text-gold transition-colors">
                    {dest.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-slate-mist">{dest.tagline}</p>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-muted-grey">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-gold" /> {dest.bestTime}
                    </span>
                    <span className="text-gold">{dest.packageCount} Packages →</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 6. Interactive 3D World Globe — Signature Experience */}
      <section className="relative overflow-hidden border-y border-ivory/10 bg-midnight py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <AnimatedSection>
            <div className="mb-10 max-w-2xl">
              <p className="font-tech text-[11px] text-gold">3D SPATIAL JOURNEY EXPLORER</p>
              <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-ivory sm:text-6xl">
                {t('sections.worldYours')}
              </h2>
              <p className="mt-3 text-sm text-slate-mist sm:text-base">
                {t('sections.worldSubtitle')}
              </p>
            </div>
          </AnimatedSection>

          <InteractiveGlobe />
        </div>
      </section>

      {/* 7. Trending Packages */}
      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10">
        <AnimatedSection>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-tech text-[11px] text-gold">MOST LOVED ITINERARIES</p>
              <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-ivory sm:text-5xl">
                {t('sections.trendingPackages')}
              </h2>
            </div>
            <Link to="/trending">
              <Button variant="outline" icon={<ArrowRight className="h-4 w-4" />} iconPosition="right">
                View All Trending
              </Button>
            </Link>
          </div>
        </AnimatedSection>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {trendingPackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </section>

      {/* 8. Package Categories */}
      <section className="border-y border-ivory/10 bg-ocean/50 py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-tech text-[11px] text-gold">CURATED COLLECTIONS</p>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-ivory sm:text-5xl">
                Explore By Travel Style
              </h2>
            </div>
            <Link to="/packages" className="text-xs font-tech text-gold hover:underline">
              Browse All 12 Categories →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {PACKAGE_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/packages/${cat.slug}`}
                className="group relative flex h-44 flex-col justify-end overflow-hidden rounded-2xl border border-ivory/10 bg-cinema-card p-4 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60"
              >
                <SafeImage
                  src={cat.img}
                  alt={cat.label}
                  className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-transparent" />
                <div className="relative z-10">
                  <span className="font-display text-lg uppercase tracking-wide text-ivory group-hover:text-gold">
                    {cat.label}
                  </span>
                  <p className="mt-0.5 text-[11px] text-slate-mist line-clamp-2">{cat.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Group Tour Promotion */}
      <section className="relative overflow-hidden py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="relative overflow-hidden rounded-3xl border border-gold/25 bg-cinema-card shadow-cinema">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative min-h-[300px] lg:col-span-6">
                <SafeImage
                  src={featuredGroup.image}
                  alt={featuredGroup.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-obsidian/30 to-cinema-card hidden lg:block" />
                <CloudOverlay intensity="light" />
              </div>

              <div className="relative z-10 flex flex-col justify-center p-8 sm:p-12 lg:col-span-6">
                <Badge variant="gold" className="w-fit">
                  Fixed Departure Group Tour (Demo)
                </Badge>
                <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-tight text-ivory sm:text-5xl">
                  {featuredGroup.title}
                </h2>
                <p className="mt-3 text-sm text-slate-mist">
                  Travel with like-minded Indian explorers on hosted small-group departures with seamless logistics, curated hotels, and guaranteed batch companionship.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-ivory/10 bg-midnight/70 p-4 text-xs sm:grid-cols-3">
                  <div>
                    <span className="block font-tech text-[9px] text-muted-grey">Next Demo Date</span>
                    <span className="mt-1 block font-semibold text-ivory">
                      {formatReadableDate(featuredGroup.departureDate)}
                    </span>
                  </div>
                  <div>
                    <span className="block font-tech text-[9px] text-muted-grey">Departure Hub</span>
                    <span className="mt-1 block font-semibold text-ivory">
                      {featuredGroup.departureCity}
                    </span>
                  </div>
                  <div>
                    <span className="block font-tech text-[9px] text-muted-grey">Duration</span>
                    <span className="mt-1 block font-semibold text-gold">
                      {featuredGroup.nights}N / {featuredGroup.days}D
                    </span>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="block font-tech text-[9px] text-muted-grey">Indicative Group Fare</span>
                    <PriceDisplay
                      amountInr={featuredGroup.priceInr}
                      suffix="/ person"
                      className="font-display text-3xl font-bold text-gold"
                    />
                  </div>
                  <Link to="/group-tours">
                    <Button size="lg" icon={<Users className="h-4 w-4" />}>
                      View Group Tours
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Travel Experience & Category Discovery — TRAVEL BEYOND EXPECTATIONS */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
        <AnimatedSection>
          <p className="font-tech text-[11px] text-gold">SIGNATURE EXPERIENCES</p>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-ivory sm:text-6xl">
            {t('sections.travelBeyond')}
          </h2>
        </AnimatedSection>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {EXPERIENCE_THEMES.map((exp, idx) => (
            <Link
              key={exp.title}
              to={exp.to}
              className={`group relative overflow-hidden rounded-3xl border border-ivory/10 bg-cinema-card ${
                idx === 0 ? 'min-h-[320px] lg:min-h-[420px]' : 'min-h-[210px]'
              } ${exp.span}`}
            >
              <SafeImage
                src={exp.image}
                alt={exp.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <div>
                  <span className="block h-[2px] w-6 bg-gold mb-2 transition-all group-hover:w-10" />
                  <h3 className="font-display text-2xl uppercase tracking-wide text-ivory group-hover:text-gold">
                    {exp.title}
                  </h3>
                </div>
                <ArrowRight className="h-5 w-5 text-ivory/70 transition-transform group-hover:translate-x-1 group-hover:text-gold" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 11. Why Choose SAES Section */}
      <section className="border-y border-ivory/10 bg-soft-white py-20 text-obsidian">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-tech text-[11px] text-gold-deep">THE SAES STANDARD</p>
              <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-obsidian sm:text-5xl">
                {t('sections.whySaes')}
              </h2>
            </div>
            <div className="flex flex-wrap gap-6 text-xs">
              <div>
                <span className="block font-display text-3xl font-bold text-obsidian">50+</span>
                <span className="text-obsidian/70">Destinations (Illustrative)</span>
              </div>
              <div>
                <span className="block font-display text-3xl font-bold text-obsidian">500+</span>
                <span className="text-obsidian/70">Happy Travellers (Sample)</span>
              </div>
              <div>
                <span className="block font-display text-3xl font-bold text-obsidian">100+</span>
                <span className="text-obsidian/70">Tour Packages (Demo)</span>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_SAES_CARDS.map((card) => (
              <div
                key={card.title}
                className="group rounded-3xl border border-obsidian/10 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-xl"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-obsidian text-gold transition-colors group-hover:bg-gold group-hover:text-obsidian">
                  {card.icon}
                </div>
                <h3 className="mt-5 font-display text-2xl uppercase tracking-wide text-obsidian">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-obsidian/75">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12 & 13. Testimonials Carousel + Offers Teaser */}
      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Sample Testimonials Carousel */}
          <div className="rounded-3xl border border-ivory/10 bg-cinema-card p-8 lg:col-span-7">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-tech text-[10px] text-gold">SAMPLE TRAVELLER FEEDBACK</p>
                <h2 className="mt-1 font-display text-3xl uppercase text-ivory">
                  Stories From Our Journeys
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    setTestimonialIdx((i) => (i - 1 + SAMPLE_TESTIMONIALS.length) % SAMPLE_TESTIMONIALS.length)
                  }
                  className="rounded-full border border-ivory/20 p-2.5 text-ivory hover:border-gold hover:text-gold"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() => setTestimonialIdx((i) => (i + 1) % SAMPLE_TESTIMONIALS.length)}
                  className="rounded-full border border-ivory/20 p-2.5 text-ivory hover:border-gold hover:text-gold"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-8">
              <StarRating rating={currentTestimonial.rating} size="md" />
              <blockquote className="mt-4 text-lg leading-relaxed text-ivory sm:text-xl">
                “{currentTestimonial.quote}”
              </blockquote>
              <div className="mt-6 flex items-center gap-3.5">
                <SafeImage
                  src={currentTestimonial.avatar}
                  alt={currentTestimonial.name}
                  className="h-12 w-12 rounded-full object-cover border border-gold/40"
                />
                <div>
                  <p className="font-semibold text-ivory">{currentTestimonial.name}</p>
                  <p className="flex items-center gap-1 text-xs text-gold">
                    <MapPin className="h-3 w-3" /> {currentTestimonial.destination} • Sample Review
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Offers Teaser */}
          <div className="relative overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-deep-teal via-cinema-card to-obsidian p-8 lg:col-span-5">
            <Badge variant="gold">
              <Tag className="h-3 w-3" /> Sample Campaign
            </Badge>
            <h3 className="mt-4 font-display text-3xl uppercase text-ivory">
              {activeOffer?.title || 'Seasonal Travel Privileges'}
            </h3>
            <p className="mt-2 text-sm text-slate-mist">
              {activeOffer?.description}
            </p>
            {activeOffer && (
              <div className="mt-5 rounded-2xl border border-gold/35 bg-obsidian/70 p-4">
                <span className="block font-tech text-[9px] text-muted-grey">Demo Promo Code</span>
                <div className="mt-1 flex items-center justify-between">
                  <span className="font-mono text-xl font-bold tracking-widest text-gold">
                    {activeOffer.code}
                  </span>
                  <span className="text-xs text-emerald-300">{activeOffer.discountLabel}</span>
                </div>
                <p className="mt-2 text-[11px] text-muted-grey">
                  Valid until {formatReadableDate(activeOffer.validUntil)} (Sample demo data)
                </p>
              </div>
            )}
            <div className="mt-6">
              <Link to="/offers">
                <Button className="w-full" icon={<Award className="h-4 w-4" />}>
                  Explore Offers &amp; Demo Coupon Check
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 14. Final Dramatic Homepage CTA */}
      <section className="relative overflow-hidden border-t border-ivory/10 py-28">
        <SafeImage
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1920&q=80"
          alt="Mountain horizon at twilight"
          className="gsap-parallax-img absolute inset-0 h-[115%] w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/75 to-obsidian/65" />
        <CloudOverlay intensity="light" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <AnimatedSection>
            <p className="font-tech text-xs text-gold">FROM INDIA TO ANYWHERE IN THE WORLD</p>
            <h2 className="mt-3 font-display text-5xl font-bold uppercase leading-[0.95] text-ivory sm:text-7xl">
              {t('sections.nextAdventure')}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-slate-mist sm:text-lg">
              {t('sections.nextAdventureSub')}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link to="/enquiry">
                <Button size="lg" icon={<Compass className="h-4 w-4" />}>
                  {t('sections.planHoliday')}
                </Button>
              </Link>
              <Link to="/destinations">
                <Button variant="outline" size="lg" icon={<ArrowRight className="h-4 w-4" />} iconPosition="right">
                  {t('sections.exploreDestinations')}
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};
