import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Home, MapPin } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { Button } from '@/components/ui/Button';

export const NotFound: React.FC = () => {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center bg-obsidian px-4 pt-24 pb-16 text-center text-ivory">
      <SEO title="Page Not Found" noIndex />
      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-cinema-card text-gold shadow-gold-glow">
        <Compass className="h-8 w-8" />
      </div>
      <p className="mt-5 font-tech text-xs text-gold">ERROR 404 — OFF THE MAP</p>
      <h1 className="mt-2 font-display text-5xl font-bold uppercase text-ivory sm:text-6xl">
        Route Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-mist">
        The destination or page you requested could not be located. Return to our homepage or browse curated destinations.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link to="/">
          <Button icon={<Home className="h-4 w-4" />}>Return Home</Button>
        </Link>
        <Link to="/destinations">
          <Button variant="outline" icon={<MapPin className="h-4 w-4" />}>
            Explore Destinations
          </Button>
        </Link>
        <Link to="/packages">
          <Button variant="secondary">Browse Packages</Button>
        </Link>
      </div>
    </div>
  );
};
