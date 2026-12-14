import React from 'react';
import { Star } from 'lucide-react';
import { useUiStore } from '@/stores/ui';
import { formatCurrency } from '@/utils/currency';

export const PriceDisplay: React.FC<{
  amountInr: number;
  suffix?: string;
  className?: string;
  showIllustrativeNote?: boolean;
}> = ({ amountInr, suffix, className = '', showIllustrativeNote = false }) => {
  const currency = useUiStore((s) => s.currency);
  const formatted = formatCurrency(amountInr, currency);

  return (
    <span className={`inline-flex items-baseline gap-1.5 ${className}`}>
      <span>{formatted}</span>
      {suffix && <span className="text-xs font-normal text-muted-grey">{suffix}</span>}
      {showIllustrativeNote && currency !== 'INR' && (
        <span className="text-[10px] font-mono uppercase text-gold/80" title="Illustrative conversion rate">
          (est.)
        </span>
      )}
    </span>
  );
};

export const StarRating: React.FC<{
  rating: number;
  reviewCount?: number;
  size?: 'sm' | 'md';
}> = ({ rating, reviewCount, size = 'sm' }) => {
  const iconClass = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.4;

  return (
    <div className="inline-flex items-center gap-1.5">
      <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
        {[0, 1, 2, 3, 4].map((idx) => {
          const filled = idx < fullStars;
          const partial = idx === fullStars && hasHalf;
          return (
            <Star
              key={idx}
              className={`${iconClass} ${
                filled
                  ? 'fill-gold text-gold'
                  : partial
                    ? 'fill-gold/50 text-gold'
                    : 'text-ivory/25'
              }`}
              aria-hidden="true"
            />
          );
        })}
      </div>
      <span className="text-xs font-medium text-ivory">{rating.toFixed(1)}</span>
      {typeof reviewCount === 'number' && (
        <span className="text-xs text-muted-grey">({reviewCount})</span>
      )}
    </div>
  );
};
