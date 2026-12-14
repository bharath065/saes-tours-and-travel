import { create } from 'zustand';
import type { BookingRecord, BookingStatus } from '@/types';
import {
  createMockBooking,
  type CreateMockBookingInput,
  getDemoBookings,
  INITIAL_DEMO_BOOKINGS,
  processMockPayment,
  saveDemoBookings,
  updateMockBookingStatus,
} from '@/services/mock/booking';

interface BookingsState {
  bookings: BookingRecord[];
  refresh: () => void;
  createBooking: (input: CreateMockBookingInput) => BookingRecord;
  confirmDemoPayment: (bookingId: string) => BookingRecord | null;
  updateStatus: (bookingId: string, status: BookingStatus, overrides?: Partial<BookingRecord>) => void;
  resetDemoBookings: () => void;
}

export const useBookingsStore = create<BookingsState>((set) => ({
  bookings: typeof window !== 'undefined' ? getDemoBookings() : INITIAL_DEMO_BOOKINGS,

  refresh: () => {
    set({ bookings: getDemoBookings() });
  },

  createBooking: (input) => {
    const record = createMockBooking(input);
    set({ bookings: getDemoBookings() });
    return record;
  },

  confirmDemoPayment: (bookingId) => {
    const updated = processMockPayment(bookingId);
    set({ bookings: getDemoBookings() });
    return updated;
  },

  updateStatus: (bookingId, status, overrides) => {
    const next = updateMockBookingStatus(bookingId, status, overrides);
    set({ bookings: next });
  },

  resetDemoBookings: () => {
    saveDemoBookings(INITIAL_DEMO_BOOKINGS);
    set({ bookings: INITIAL_DEMO_BOOKINGS });
  },
}));
