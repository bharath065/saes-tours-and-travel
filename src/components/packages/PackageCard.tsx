import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowRight, Clock, Heart, MapPin, TrendingUp } from 'lucide-react';
import type { TravelPackage } from '@/types';
import { useWishlistStore } from '@/stores/wishlist';
import { Badge } from '@/components/ui/Badge';
import { PriceDisplay, StarRating } from '@/components/ui/DisplayUtils';
import { SafeImage } from '@/components/ui/Feedback';

export const PackageCard: React.FC<{ pkg: TravelPackage }> = ({ pkg }) => {
  const { savedIds, toggle } = useWishlistStore();
  const isSaved = savedIds.includes(pkg.id);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggle(pkg.id);
    toast.success(added ? `Saved "${pkg.title}" to wishlist` : `Removed "${pkg.title}" from wishlist`);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: py * -5, ry: px * 5 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 220ms ease-out',
      }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-ivory/10 bg-cinema-card shadow-cinema transition-colors hover:border-gold/45"
    >
      <Link to={`/packages/${pkg.slug}`} className="flex flex-1 flex-col">
        {/* Image Header */}
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <SafeImage
            src={pkg.coverImage}
            alt={`${pkg.title} — ${pkg.destination}, ${pkg.country}`}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cinema-card via-cinema-card/15 to-transparent" />

          {/* Top Left Badges */}
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <Badge variant="gold">{pkg.category}</Badge>
            {pkg.trending && (
              <Badge variant="emerald">
                <TrendingUp className="h-3 w-3" aria-hidden="true" />
                Trending
              </Badge>
            )}
          </div>

          {/* Wishlist Heart */}
          <button
            type="button"
            onClick={handleToggleWishlist}
            aria-label={isSaved ? `Remove ${pkg.title} from wishlist` : `Save ${pkg.title} to wishlist`}
            aria-pressed={isSaved}
            className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition ${
              isSaved
                ? 'border-gold bg-gold text-obsidian shadow-gold-glow'
                : 'border-ivory/25 bg-obsidian/60 text-ivory hover:border-gold hover:text-gold'
            }`}
          >
            <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>

          {/* Bottom Duration Pill */}
          <div className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full bg-obsidian/75 px-3 py-1 text-xs text-ivory backdrop-blur-md">
            <Clock className="h-3 w-3 text-gold" aria-hidden="true" />
            <span>{pkg.durationLabel}</span>
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <p className="flex items-center gap-1.5 font-tech text-[10px] text-gold">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              <span>
                {pkg.destination} • {pkg.country}
              </span>
            </p>
            <h3 className="mt-2 font-display text-2xl uppercase leading-tight tracking-wide text-ivory transition-colors group-hover:text-gold">
              {pkg.title}
            </h3>
            <div className="mt-2.5">
              <StarRating rating={pkg.rating} reviewCount={pkg.reviewCount} />
            </div>
          </div>

          <div className="mt-5 flex items-end justify-between border-t border-ivory/10 pt-4">
            <div>
              <span className="block font-tech text-[9px] text-muted-grey">Starting From</span>
              <PriceDisplay
                amountInr={pkg.priceInr}
                suffix="/ person"
                showIllustrativeNote
                className="font-display text-2xl font-bold text-ivory"
              />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ivory/20 px-3.5 py-2 text-xs font-medium text-ivory transition group-hover:border-gold group-hover:bg-gold group-hover:text-obsidian">
              <span>View Details</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
};
