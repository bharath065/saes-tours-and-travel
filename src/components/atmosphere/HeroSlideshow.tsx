import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  Pause,
  Play,
} from 'lucide-react';
import { HERO_SLIDES } from '@/services/mock/destinations';
import { CloudOverlay } from './CloudOverlay';
import { SafeImage } from '@/components/ui/Feedback';

const AUTOPLAY_MS = 6500;

export const HeroSlideshow: React.FC = () => {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const dragStartX = useRef<number | null>(null);

  const total = HERO_SLIDES.length;
  const current = HERO_SLIDES[activeIndex];

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex(((index % total) + total) % total);
    },
    [total],
  );

  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    if (isPaused || isHoverPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, isHoverPaused, total]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMouseOffset({
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  // Ordered upcoming cards for the lower-right 3D stack (active card first, then next 3)
  const orderedCards = Array.from({ length: 4 }, (_, offset) => {
    const idx = (activeIndex + offset) % total;
    return { slide: HERO_SLIDES[idx], originalIndex: idx, offset };
  });

  const progressPct = ((activeIndex + 1) / total) * 100;

  return (
    <section
      aria-label="Featured travel destinations showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setMouseOffset({ x: 0, y: 0 });
        setIsHoverPaused(false);
      }}
      className="relative min-h-[92vh] lg:min-h-screen w-full overflow-hidden bg-obsidian pt-[72px] focus:outline-none"
    >
      {/* Top Edge Golden Progress Indicator (matching reference video) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[3px] bg-ivory/10">
        <motion.div
          key={activeIndex}
          initial={{ width: '0%' }}
          animate={{ width: isPaused || isHoverPaused ? `${progressPct}%` : '100%' }}
          transition={{
            duration: isPaused || isHoverPaused ? 0.3 : AUTOPLAY_MS / 1000,
            ease: 'linear',
          }}
          className="h-full bg-gold shadow-[0_0_12px_rgba(230,182,79,0.8)]"
        />
      </div>

      {/* Full-Bleed Cinematic Background Photography with Parallax & Crossfade */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-0"
        >
          <div
            className="h-full w-full transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(${mouseOffset.x * -12}px, ${mouseOffset.y * -8}px, 0) scale(1.04)`,
            }}
          >
            <SafeImage
              src={current.image}
              alt={`${current.titleLine1} ${current.titleLine2} — ${current.country}`}
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Dark Cinematic Gradient Overlays & Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(90deg, rgba(7,16,22,0.92) 0%, rgba(7,16,22,0.68) 44%, rgba(7,16,22,0.28) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-obsidian via-transparent to-obsidian/55"
      />

      {/* Atmospheric Layered Clouds */}
      <CloudOverlay intensity="medium" className="z-10" />

      {/* Main Content Grid */}
      <div className="relative z-20 mx-auto flex min-h-[calc(92vh-72px)] lg:min-h-[calc(100vh-72px)] max-w-[1440px] flex-col justify-between px-4 pb-8 pt-10 sm:px-6 lg:px-10 lg:pb-12 lg:pt-14">
        <div className="grid flex-1 grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left: Oversized Editorial Typography & CTAs */}
          <div
            className="lg:col-span-6 xl:col-span-5"
            style={{
              transform: `translate3d(${mouseOffset.x * 6}px, ${mouseOffset.y * 4}px, 0)`,
              transition: 'transform 220ms ease-out',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Thin top accent bar */}
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-[2px] w-9 bg-gold" />
                  <span className="font-tech text-[11px] text-gold">{current.category}</span>
                </div>

                {/* Location label */}
                <p className="flex items-center gap-1.5 text-sm font-medium tracking-wide text-ivory/90 sm:text-base">
                  <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>{current.regionLabel}</span>
                </p>

                {/* Massive Condensed Oswald Title */}
                <h1 className="mt-3 font-display text-5xl font-bold uppercase leading-[0.92] tracking-tight text-ivory sm:text-7xl xl:text-[5.25rem]">
                  <span className="block">{current.titleLine1}</span>
                  <span className="block text-ivory/95">{current.titleLine2}</span>
                </h1>

                {/* Editorial description */}
                <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-mist/90 sm:text-base">
                  {current.description}
                </p>

                {/* Action Row matching reference video */}
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    to={`/enquiry?destination=${encodeURIComponent(current.titleLine1)}`}
                    aria-label={`Plan trip to ${current.titleLine1}`}
                    title={t('hero.planTrip')}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-gold text-obsidian shadow-gold-glow transition-transform duration-200 hover:scale-105 hover:bg-gold-dark"
                  >
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </Link>

                  <Link
                    to={`/destinations/${current.slug}`}
                    className="inline-flex items-center gap-2.5 rounded-full border border-ivory/45 bg-obsidian/45 px-6 py-3 font-tech text-[11px] text-ivory backdrop-blur-md transition-all duration-200 hover:border-gold hover:bg-gold hover:text-obsidian"
                  >
                    <span>{t('hero.exploreDestination')}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>

                  <Link
                    to={`/enquiry?destination=${encodeURIComponent(current.titleLine1)}`}
                    className="text-xs font-medium uppercase tracking-widest text-ivory/80 underline-offset-4 transition hover:text-gold hover:underline"
                  >
                    {t('hero.planTrip')}
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right-Bottom: Floating 3D Destination Card Carousel */}
          <div
            className="lg:col-span-6 xl:col-span-7"
            onMouseEnter={() => setIsHoverPaused(true)}
            onMouseLeave={() => setIsHoverPaused(false)}
            onFocus={() => setIsHoverPaused(true)}
            onBlur={() => setIsHoverPaused(false)}
            onPointerDown={(e) => {
              dragStartX.current = e.clientX;
            }}
            onPointerUp={(e) => {
              if (dragStartX.current === null) return;
              const delta = e.clientX - dragStartX.current;
              dragStartX.current = null;
              if (delta < -45) goNext();
              else if (delta > 45) goPrev();
            }}
          >
            <div className="perspective-1200 relative flex items-end gap-4 overflow-x-auto pb-4 pt-6 no-scrollbar sm:gap-5 lg:overflow-visible">
              {orderedCards.map(({ slide, originalIndex, offset }) => {
                const isActive = offset === 0;
                const tiltY = offset === 0 ? 0 : -4 - offset * 2;
                const translateZ = isActive ? 28 : -offset * 24;
                const scale = isActive ? 1.04 : Math.max(0.86, 1 - offset * 0.05);

                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      goTo(originalIndex);
                      setIsPaused(true);
                    }}
                    aria-label={`Select destination ${slide.titleLine1} ${slide.titleLine2}, ${slide.country}`}
                    aria-pressed={isActive}
                    style={{
                      transform: `perspective(1200px) translateZ(${translateZ}px) rotateY(${
                        tiltY + mouseOffset.x * 2.5
                      }deg) rotateX(${mouseOffset.y * -2}deg) scale(${scale})`,
                    }}
                    className={`group relative shrink-0 overflow-hidden rounded-2xl text-left transition-all duration-500 ease-out focus-visible:ring-2 focus-visible:ring-gold ${
                      isActive
                        ? 'h-[260px] w-[190px] sm:h-[320px] sm:w-[225px] border-2 border-gold/80 shadow-card-3d z-20'
                        : 'h-[235px] w-[165px] sm:h-[290px] sm:w-[200px] border border-ivory/20 opacity-85 hover:opacity-100 hover:border-gold/50 shadow-cinema'
                    }`}
                  >
                    <SafeImage
                      src={slide.cardImage}
                      alt={`${slide.titleLine1} ${slide.titleLine2}`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/25 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <span className="mb-2 block h-[2px] w-5 bg-gold transition-all duration-300 group-hover:w-8" />
                      <span className="block text-[10px] font-medium tracking-wider text-slate-mist">
                        {slide.country}
                      </span>
                      <span className="mt-0.5 block font-display text-lg font-bold uppercase leading-tight text-ivory sm:text-xl">
                        {slide.titleLine1}
                        <br />
                        {slide.titleLine2}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Controls Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ivory/10 pt-5 lg:border-t-0 lg:pt-2">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous destination slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/35 bg-obsidian/50 text-ivory backdrop-blur-md transition hover:border-gold hover:bg-gold hover:text-obsidian"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next destination slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/35 bg-obsidian/50 text-ivory backdrop-blur-md transition hover:border-gold hover:bg-gold hover:text-obsidian"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume slideshow autoplay' : 'Pause slideshow autoplay'}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-ivory/25 bg-obsidian/50 px-3.5 text-xs text-slate-mist backdrop-blur-md transition hover:border-gold hover:text-gold"
            >
              {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{isPaused ? 'Paused' : t('hero.autoplay')}</span>
            </button>
          </div>

          {/* Center-Right Gold Progress Line + Large Slide Counter */}
          <div className="flex flex-1 items-center gap-4 sm:max-w-md lg:max-w-lg">
            <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-ivory/20">
              <div
                className="h-full bg-gold transition-all duration-500 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="flex items-baseline gap-1.5 font-display text-ivory">
              <span className="text-3xl font-bold leading-none sm:text-4xl">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>
              <span className="text-sm text-muted-grey">/ {String(total).padStart(2, '0')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
