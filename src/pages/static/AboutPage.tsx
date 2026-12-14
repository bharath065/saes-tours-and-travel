import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Compass, Globe, Headphones, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SafeImage } from '@/components/ui/Feedback';

const VALUES = [
  { icon: <Compass className="h-5 w-5" />, title: 'Personalised Planning', desc: 'Every trip begins around your rhythm, dietary preferences, and pace.' },
  { icon: <Sparkles className="h-5 w-5" />, title: 'Curated Quality', desc: 'Boutique resorts, heritage stays, and scenic rail experiences vetted for comfort.' },
  { icon: <Globe className="h-5 w-5" />, title: 'Global Reach from India', desc: 'Seamless departures from Chennai, Bengaluru, Mumbai, Delhi, Kochi, and beyond.' },
  { icon: <ShieldCheck className="h-5 w-5" />, title: 'Transparent Guidance', desc: 'Clear itineraries, inclusions, and pre-departure visa & forex checklists.' },
  { icon: <Headphones className="h-5 w-5" />, title: 'Attentive Care', desc: 'Dependable assistance designed around family, senior, and corporate travellers.' },
  { icon: <HeartHandshake className="h-5 w-5" />, title: 'Lasting Memories', desc: 'Thoughtful local moments that transform sightseeing into lifelong stories.' },
];

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-obsidian pb-20 pt-28 text-ivory">
      <SEO title="About SAES Tours & Travels" path="/about" />

      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Badge variant="gold">Brand Story &amp; Vision</Badge>
            <h1 className="mt-4 font-display text-5xl font-bold uppercase leading-[0.95] text-ivory sm:text-6xl">
              From India to Anywhere in the World.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-mist">
              SAES Tours &amp; Travels is envisioned as a contemporary Indian luxury and curated holiday brand—combining thoughtful domestic circuits with effortless international journeys across Asia, Europe, Oceania, Africa, and the Americas.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-grey">
              Note: Company narrative, heritage timeline placeholders, and showcase metrics below are illustrative demonstration copy prepared for frontend presentation pending final corporate profile details.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/enquiry">
                <Button size="lg" icon={<Compass className="h-4 w-4" />}>
                  Plan Your Trip
                </Button>
              </Link>
              <Link to="/destinations">
                <Button variant="outline" size="lg">
                  Explore Destinations
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-ivory/15 shadow-cinema">
              <SafeImage
                src="https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1400&q=80"
                alt="Alpine landscape inspiration"
                className="h-[380px] w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Sample Statistics (clearly marked demo) */}
        <div className="mt-16 grid grid-cols-2 gap-4 rounded-3xl border border-gold/25 bg-cinema-card p-8 sm:grid-cols-4">
          {[
            { num: '50+', label: 'Destinations (Sample Stat)' },
            { num: '500+', label: 'Happy Travellers (Demo)' },
            { num: '100+', label: 'Tour Packages (Illustrative)' },
            { num: '24/7', label: 'Support Concept (Demo)' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <span className="block font-display text-4xl font-bold text-gold sm:text-5xl">
                {stat.num}
              </span>
              <span className="mt-1 block text-xs text-slate-mist">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-ivory/10 bg-cinema-card p-8">
            <Award className="h-6 w-6 text-gold" />
            <h2 className="mt-4 font-display text-3xl uppercase text-ivory">Our Mission</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-mist">
              To make domestic and international travel effortless, transparent, and deeply personal for Indian travellers—removing planning friction while elevating every stay, transfer, and cultural discovery.
            </p>
          </div>
          <div className="rounded-3xl border border-ivory/10 bg-cinema-card p-8">
            <Globe className="h-6 w-6 text-gold" />
            <h2 className="mt-4 font-display text-3xl uppercase text-ivory">Our Vision</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-mist">
              To stand as a trusted bridge connecting Indian explorers, families, honeymooners, and corporate teams with the world’s most extraordinary landscapes and boutique hospitality partners.
            </p>
          </div>
        </div>

        {/* 6 Core Values */}
        <div className="mt-16">
          <p className="font-tech text-[10px] text-gold">CORE PRINCIPLES</p>
          <h2 className="mt-2 font-display text-4xl uppercase text-ivory">Our Six Pillars</h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v) => (
              <div key={v.title} className="rounded-3xl border border-ivory/10 bg-cinema-card p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/15 text-gold">
                  {v.icon}
                </div>
                <h3 className="mt-4 font-display text-2xl uppercase text-ivory">{v.title}</h3>
                <p className="mt-2 text-sm text-slate-mist">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
