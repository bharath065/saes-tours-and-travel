import React from 'react';
import type { BookingStatus } from '@/types';

export interface BadgeProps {
  variant?: 'gold' | 'emerald' | 'amber' | 'rose' | 'slate' | 'ocean' | 'coral';
  className?: string;
  children: React.ReactNode;
}

const BADGE_CLASSES: Record<NonNullable<BadgeProps['variant']>, string> = {
  gold: 'bg-gold/15 text-gold border border-gold/35',
  coral: 'bg-gold/15 text-gold border border-gold/35',
  emerald: 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30',
  amber: 'bg-amber-500/15 text-amber-300 border border-amber-400/30',
  rose: 'bg-rose-500/15 text-rose-300 border border-rose-400/30',
  slate: 'bg-ivory/10 text-slate-mist border border-ivory/15',
  ocean: 'bg-deep-teal text-ivory border border-ivory/15',
};

export const Badge: React.FC<BadgeProps> = ({
  variant = 'gold',
  className = '',
  children,
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-widest ${BADGE_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
};

export const BOOKING_STATUS_META: Record<
  BookingStatus,
  { label: string; variant: NonNullable<BadgeProps['variant']> }
> = {
  'pending-quote': { label: 'Pending Quote', variant: 'slate' },
  'awaiting-payment': { label: 'Awaiting Payment', variant: 'amber' },
  'payment-verified': { label: 'Payment Verified (Demo)', variant: 'emerald' },
  'booking-processing': { label: 'Processing (Demo)', variant: 'amber' },
  confirmed: { label: 'Confirmed (Demo)', variant: 'emerald' },
  completed: { label: 'Completed', variant: 'ocean' },
  cancelled: { label: 'Cancelled', variant: 'rose' },
  'cancellation-requested': { label: 'Cancellation Requested', variant: 'amber' },
  'refund-pending': { label: 'Refund Pending (Demo)', variant: 'amber' },
  'payment-failed': { label: 'Payment Failed (Demo)', variant: 'rose' },
  'supplier-failed': { label: 'Supplier Failed (Demo)', variant: 'rose' },
  'recovery-required': { label: 'Recovery Required', variant: 'rose' },
};

export const BookingStatusBadge: React.FC<{ status: BookingStatus }> = ({ status }) => {
  const meta = BOOKING_STATUS_META[status] || { label: status, variant: 'slate' as const };
  return <Badge variant={meta.variant}>{meta.label}</Badge>;
};
