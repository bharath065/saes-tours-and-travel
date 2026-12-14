import React from 'react';
import { Coffee, Hotel, MapPin, Utensils } from 'lucide-react';
import type { ItineraryDay } from '@/types';
import { Accordion, type AccordionItem } from '@/components/ui/Interactive';

export const ItineraryTimeline: React.FC<{ days: ItineraryDay[] }> = ({ days }) => {
  const items: AccordionItem[] = days.map((day) => ({
    id: `day-${day.day}`,
    title: (
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex h-8 w-16 items-center justify-center rounded-full bg-gold/15 font-tech text-[10px] text-gold border border-gold/30">
          DAY {String(day.day).padStart(2, '0')}
        </span>
        <span className="font-display text-lg uppercase tracking-wide text-ivory">{day.title}</span>
      </div>
    ),
    subtitle: (
      <span className="inline-flex items-center gap-1.5">
        <MapPin className="h-3 w-3 text-gold" aria-hidden="true" />
        {day.destination}
      </span>
    ),
    content: (
      <div className="space-y-4">
        <p className="text-sm leading-relaxed text-slate-mist">{day.description}</p>

        {day.activities.length > 0 && (
          <div>
            <span className="font-tech text-[10px] text-gold">Highlights &amp; Activities</span>
            <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {day.activities.map((act) => (
                <li key={act} className="flex items-start gap-2 text-xs text-ivory/90">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap gap-4 border-t border-ivory/10 pt-3 text-xs text-muted-grey">
          <span className="inline-flex items-center gap-1.5">
            <Utensils className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            Meals: {day.meals.length > 0 ? day.meals.join(', ') : 'At leisure'}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Hotel className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            Stay: {day.accommodation}
          </span>
        </div>

        {day.notes && (
          <div className="flex items-start gap-2 rounded-xl bg-ocean/70 p-3 text-xs text-slate-mist">
            <Coffee className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <span>{day.notes}</span>
          </div>
        )}
      </div>
    ),
  }));

  return <Accordion items={items} allowMultiple defaultOpenIds={['day-1']} />;
};
