import type { OfferCampaign } from '@/types';
import { addDaysIso } from '@/utils/storage';

// Future-relative demonstration validity dates so no expired 2025 offers show as active
export const INITIAL_OFFERS: OfferCampaign[] = [
  {
    id: 'off-1',
    title: 'International Early Bird',
    code: 'EARLYBIRD15',
    category: 'International',
    discountType: 'percent',
    discountValue: 15,
    discountLabel: '15% Off (Demo)',
    description:
      'Book European, Japanese, or South-East Asian journeys 60+ days ahead and unlock an illustrative 15% early-bird savings.',
    validUntil: addDaysIso(75),
    terms: [
      'Sample demonstration offer valid on international holiday packages.',
      'Maximum illustrative cap ₹18,000 per booking.',
      'Cannot be combined with other promo codes in demo calculator.',
    ],
    image:
      'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1000&q=80',
    active: true,
  },
  {
    id: 'off-2',
    title: 'Honeymoon Paradise',
    code: 'HONEYMOON',
    category: 'Honeymoon',
    discountType: 'flat',
    discountValue: 7500,
    discountLabel: '₹7,500 Off + Complimentary Perks (Demo)',
    description:
      'Exclusive couple celebration offer for Bali, Maldives, Switzerland, and Kerala boutique retreats.',
    validUntil: addDaysIso(90),
    terms: [
      'Illustrative sample discount on honeymoon packages above ₹60,000.',
      'Includes demo flower bed & candlelight dinner highlight.',
    ],
    image:
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80',
    active: true,
  },
  {
    id: 'off-3',
    title: 'Group Tour Saver',
    code: 'GROUP6',
    category: 'Group Tours',
    discountType: 'flat',
    discountValue: 2000,
    discountLabel: '₹2,000 Off per Traveller (Demo)',
    description:
      'Special savings for families and friends booking fixed-departure Kerala, Rajasthan, or Ladakh batches.',
    validUntil: addDaysIso(110),
    terms: [
      'Sample offer applicable on group departure bookings.',
      'Subject to illustrative batch seat availability.',
    ],
    image:
      'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1000&q=80',
    active: true,
  },
  {
    id: 'off-4',
    title: 'Weekend Domestic Escape',
    code: 'WEEKEND',
    category: 'Domestic',
    discountType: 'percent',
    discountValue: 10,
    discountLabel: '10% Off Short Breaks (Demo)',
    description:
      'Instant frontend promo demonstration for Goa, Ooty, Kerala, and spiritual short getaways.',
    validUntil: addDaysIso(45),
    terms: [
      'Sample domestic package promo code for demonstration.',
      'Maximum illustrative discount ₹4,500.',
    ],
    image:
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=80',
    active: true,
  },
];
