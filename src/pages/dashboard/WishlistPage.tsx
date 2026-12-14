import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2 } from 'lucide-react';
import { useWishlistStore } from '@/stores/wishlist';
import { useCatalogStore } from '@/stores/catalog';
import { SEO } from '@/components/common/SEO';
import { Button } from '@/components/ui/Button';
import { PriceDisplay } from '@/components/ui/DisplayUtils';
import { SafeImage } from '@/components/ui/Feedback';

export const WishlistPage: React.FC = () => {
  const { savedIds, remove } = useWishlistStore();
  const packages = useCatalogStore((s) => s.packages);

  const savedPackages = packages.filter((p) => savedIds.includes(p.id));

  return (
    <div className="space-y-6">
      <SEO title="Saved Trips — Wishlist" path="/dashboard/wishlist" noIndex />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold uppercase text-obsidian sm:text-4xl">
            Saved Trips ({savedPackages.length})
          </h1>
          <p className="text-xs text-obsidian/65">
            Synced locally across every package card via `saes-wishlist`.
          </p>
        </div>
        <Link to="/packages">
          <Button size="sm" variant="outline" className="border-obsidian/20 text-obsidian hover:bg-obsidian hover:text-ivory">
            Browse Packages
          </Button>
        </Link>
      </div>

      {savedPackages.length === 0 ? (
        <div className="rounded-3xl border border-obsidian/10 bg-white p-12 text-center">
          <Heart className="mx-auto h-10 w-10 text-gold-deep" />
          <h2 className="mt-4 font-display text-2xl uppercase text-obsidian">No Saved Trips Yet</h2>
          <p className="mt-2 text-sm text-obsidian/65">
            Tap the heart icon on any holiday package to bookmark it here.
          </p>
          <Link to="/packages" className="mt-5 inline-block">
            <Button>Browse Packages</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {savedPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="overflow-hidden rounded-3xl border border-obsidian/10 bg-white shadow-sm"
            >
              <div className="relative h-44 w-full">
                <SafeImage src={pkg.coverImage} alt={pkg.title} className="h-full w-full object-cover" />
              </div>
              <div className="p-5">
                <p className="font-mono text-[10px] uppercase text-gold-deep">
                  {pkg.destination} • {pkg.durationLabel}
                </p>
                <h2 className="mt-1 font-display text-xl uppercase text-obsidian">{pkg.title}</h2>
                <PriceDisplay
                  amountInr={pkg.priceInr}
                  suffix="/ person"
                  className="mt-2 font-display text-xl font-bold text-obsidian"
                />
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-obsidian/10 pt-4">
                  <Link to={`/packages/${pkg.slug}`}>
                    <Button size="sm">View Package</Button>
                  </Link>
                  <button
                    type="button"
                    onClick={() => remove(pkg.id)}
                    aria-label={`Remove ${pkg.title}`}
                    className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
