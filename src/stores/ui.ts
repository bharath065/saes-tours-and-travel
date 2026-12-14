import { create } from 'zustand';
import i18n from '@/i18n/config';
import type { CurrencyCode, LanguageCode } from '@/types';
import { safeReadStorage, safeWriteStorage } from '@/utils/storage';

const CURRENCY_KEY = 'saes-currency';
const LANGUAGE_KEY = 'saes-language';
const NOTIF_KEY = 'saes-notifications';

export interface NotificationPrefs {
  email: boolean;
  booking: boolean;
  promotional: boolean;
}

interface UiState {
  currency: CurrencyCode;
  language: LanguageCode;
  mobileMenuOpen: boolean;
  notifications: NotificationPrefs;
  setCurrency: (currency: CurrencyCode) => void;
  setLanguage: (language: LanguageCode) => void;
  setMobileMenuOpen: (open: boolean) => void;
  setNotifications: (prefs: Partial<NotificationPrefs>) => void;
}

function getInitialCurrency(): CurrencyCode {
  if (typeof window === 'undefined') return 'INR';
  const raw = window.localStorage.getItem(CURRENCY_KEY);
  if (raw === 'INR' || raw === 'USD' || raw === 'EUR' || raw === 'GBP' || raw === 'AED' || raw === 'SGD') {
    return raw;
  }
  return safeReadStorage<CurrencyCode>(CURRENCY_KEY, 'INR');
}

function getInitialLanguage(): LanguageCode {
  if (typeof window === 'undefined') return 'en';
  const raw = window.localStorage.getItem(LANGUAGE_KEY);
  if (raw === 'en' || raw === 'ta' || raw === 'hi' || raw === 'ml' || raw === 'te') {
    return raw;
  }
  return 'en';
}

export const useUiStore = create<UiState>((set, get) => ({
  currency: getInitialCurrency(),
  language: getInitialLanguage(),
  mobileMenuOpen: false,
  notifications:
    typeof window !== 'undefined'
      ? safeReadStorage<NotificationPrefs>(NOTIF_KEY, {
          email: true,
          booking: true,
          promotional: false,
        })
      : { email: true, booking: true, promotional: false },

  setCurrency: (currency) => {
    try {
      window.localStorage.setItem(CURRENCY_KEY, currency);
    } catch {
      // ignore
    }
    set({ currency });
  },

  setLanguage: (language) => {
    try {
      window.localStorage.setItem(LANGUAGE_KEY, language);
    } catch {
      // ignore
    }
    i18n.changeLanguage(language);
    set({ language });
  },

  setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),

  setNotifications: (prefs) => {
    const next = { ...get().notifications, ...prefs };
    safeWriteStorage(NOTIF_KEY, next);
    set({ notifications: next });
  },
}));
