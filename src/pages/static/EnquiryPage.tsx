import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Compass, Headphones, ShieldCheck } from 'lucide-react';
import { EnquiryForm } from '@/components/enquiry/EnquiryForm';
import { SEO } from '@/components/common/SEO';

export const EnquiryPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const destination = searchParams.get('destination') || '';
  const pkg = searchParams.get('package') || '';

  return (
    <div className="bg-obsidian pb-20 pt-28 text-ivory">
      <SEO title="Plan Your Trip — Enquiry" path="/enquiry" />

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <p className="font-tech text-[11px] text-gold">BESPOKE HOLIDAY DESIGN</p>
            <h1 className="font-display text-5xl font-bold uppercase leading-[0.95] text-ivory sm:text-6xl">
              Plan Your Journey With SAES
            </h1>
            <p className="text-sm leading-relaxed text-slate-mist sm:text-base">
              Share your destination wishes, preferred travel window, and comfort style. In this frontend demonstration, your submission creates a local enquiry reference viewable inside the Admin Enquiries console.
            </p>

            <div className="space-y-4 pt-2">
              {[
                {
                  icon: <Compass className="h-5 w-5" />,
                  title: 'Tailored Pacing',
                  desc: 'Honeymoons, multi-generational family circuits, cruises, or corporate retreats.',
                },
                {
                  icon: <ShieldCheck className="h-5 w-5" />,
                  title: 'Transparent Breakdown',
                  desc: 'Clear inclusions, visa checklists, and illustrative forex guidance.',
                },
                {
                  icon: <Headphones className="h-5 w-5" />,
                  title: 'Dedicated Concierge Concept',
                  desc: 'Sample end-to-end itinerary coordination from Indian departure cities.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl border border-ivory/10 bg-cinema-card p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold">
                    {item.icon}
                  </div>
                  <div>
                    <h2 className="font-display text-lg uppercase text-ivory">{item.title}</h2>
                    <p className="mt-1 text-xs text-muted-grey">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm defaultDestination={destination} defaultPackage={pkg} />
          </div>
        </div>
      </div>
    </div>
  );
};
