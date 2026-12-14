import { describe, expect, it, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n/config';
import { formatCurrency, convertFromInr } from '@/utils/currency';
import { createMockBooking, processMockPayment, getDemoBookings } from '@/services/mock/booking';
import { useWishlistStore } from '@/stores/wishlist';
import { SearchConsole } from '@/components/search/SearchConsole';
import { ForexPage } from '@/pages/static/ForexPage';
import { OffersPage } from '@/pages/static/OffersPage';
import { PackageListing } from '@/pages/packages/PackageListing';
import { useCatalogStore } from '@/stores/catalog';

describe('SAES Core Logic & Components', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('converts and formats currencies accurately with illustrative rates', () => {
    expect(formatCurrency(34500, 'INR')).toBe('₹34,500');
    expect(Math.round(convertFromInr(8500, 'USD'))).toBe(100);
    expect(formatCurrency(8500, 'USD')).toBe('$100');
  });

  it('persists bus seats, boarding point, and payment confirmation in mock bookings', () => {
    const created = createMockBooking({
      serviceType: 'buses',
      itemTitle: 'KPN Travels — Volvo AC',
      route: 'Chennai → Bengaluru',
      travelDate: '2026-12-25',
      travellers: [{ fullName: 'Ravi Kumar', age: 30, gender: 'Male' }],
      basePriceInr: 1150,
      serviceFeeInr: 23,
      taxesInr: 58,
      addonsInr: 0,
      selectedAddons: [],
      totalPayableInr: 1231,
      paymentMethod: 'UPI',
      selectedSeats: ['A1', 'A2'],
      boardingPoint: 'Koyambedu',
    });

    expect(created.selectedSeats).toEqual(['A1', 'A2']);
    expect(created.boardingPoint).toBe('Koyambedu');
    expect(created.status).toBe('awaiting-payment');

    const confirmed = processMockPayment(created.id);
    expect(confirmed?.status).toBe('confirmed');
    expect(getDemoBookings().some((b) => b.id === created.id && b.boardingPoint === 'Koyambedu')).toBe(
      true,
    );
  });

  it('toggles wishlist items in Zustand store', () => {
    const store = useWishlistStore.getState();
    const added = store.toggle('pkg-swiss-alpine');
    expect(added).toBe(true);
    expect(useWishlistStore.getState().has('pkg-swiss-alpine')).toBe(true);
    const removed = store.toggle('pkg-swiss-alpine');
    expect(removed).toBe(false);
    expect(useWishlistStore.getState().has('pkg-swiss-alpine')).toBe(false);
  });

  it('renders SearchConsole with all 7 travel service tabs including Cruises', () => {
    render(
      <I18nextProvider i18n={i18n}>
        <MemoryRouter>
          <SearchConsole />
        </MemoryRouter>
      </I18nextProvider>,
    );

    expect(screen.getByRole('tab', { name: /flights/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /hotels/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /packages/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /trains/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /buses/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /cruises/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /group tours/i })).toBeInTheDocument();
  });

  it('calculates illustrative currency conversion on ForexPage', () => {
    render(
      <HelmetProvider>
        <MemoryRouter>
          <ForexPage />
        </MemoryRouter>
      </HelmetProvider>,
    );

    // Default ₹10,000 INR -> USD at 84.95 sell rate = 117.72 USD
    expect(screen.getByText(/117\.72 USD/i)).toBeInTheDocument();
  });

  it('validates demo coupon codes on OffersPage', () => {
    render(
      <HelmetProvider>
        <MemoryRouter>
          <OffersPage />
        </MemoryRouter>
      </HelmetProvider>,
    );

    const input = screen.getByLabelText(/demo coupon code/i);
    fireEvent.change(input, { target: { value: 'EARLYBIRD15' } });
    fireEvent.click(screen.getByRole('button', { name: /validate coupon/i }));

    expect(screen.getByText(/Applied EARLYBIRD15/i)).toBeInTheDocument();
  });

  it('keeps catalog updates consistent between Admin store and public PackageListing', () => {
    useCatalogStore.getState().resetAllDemoData();
    useCatalogStore.getState().addPackage({
      id: 'pkg-test-sync',
      slug: 'test-sync-journey',
      title: 'Andaman Coral Retreat',
      destination: 'Andaman',
      destinationSlug: 'andaman',
      country: 'India',
      category: 'domestic',
      experienceType: 'beach-escapes',
      durationDays: 5,
      durationNights: 4,
      durationLabel: '4 Nights / 5 Days',
      priceInr: 29500,
      rating: 4.9,
      reviewCount: 15,
      trending: true,
      featured: true,
      coverImage: '',
      gallery: [],
      overview: 'Test package sync.',
      highlights: ['Coral Reef'],
      accommodation: '4★ Island Resort',
      transportation: 'Ferry & Cab',
      groupSizeMin: 2,
      groupSizeMax: 10,
      languages: ['English'],
      departureCities: ['Chennai'],
      tags: ['Andaman'],
      inclusions: ['Stay'],
      exclusions: ['Flights'],
      importantNotes: ['Demo'],
      itinerary: [],
    });

    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={['/packages']}>
          <PackageListing />
        </MemoryRouter>
      </HelmetProvider>,
    );

    expect(
      screen.getByRole('heading', { name: /Andaman Coral Retreat/i }),
    ).toBeInTheDocument();
  });
});
