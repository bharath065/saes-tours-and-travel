import type { CurrencyCode } from '@/types';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  name: string;
  inrPerUnit: number; // Illustrative fixed frontend conversion values
}

export const CURRENCY_CONFIG: Record<CurrencyCode, CurrencyConfig> = {
  INR: { code: 'INR', symbol: '₹', name: 'Indian Rupee', inrPerUnit: 1 },
  USD: { code: 'USD', symbol: '$', name: 'US Dollar', inrPerUnit: 85 },
  EUR: { code: 'EUR', symbol: '€', name: 'Euro', inrPerUnit: 93 },
  GBP: { code: 'GBP', symbol: '£', name: 'British Pound', inrPerUnit: 108 },
  AED: { code: 'AED', symbol: 'AED ', name: 'UAE Dirham', inrPerUnit: 23 },
  SGD: { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', inrPerUnit: 63 },
};

export function convertFromInr(amountInr: number, currency: CurrencyCode): number {
  const rate = CURRENCY_CONFIG[currency]?.inrPerUnit || 1;
  return amountInr / rate;
}

export function formatCurrency(amountInr: number, currency: CurrencyCode = 'INR'): string {
  const config = CURRENCY_CONFIG[currency] || CURRENCY_CONFIG.INR;
  const converted = convertFromInr(amountInr, currency);

  if (currency === 'INR') {
    return `${config.symbol}${Math.round(converted).toLocaleString('en-IN')}`;
  }

  return `${config.symbol}${converted.toLocaleString('en-US', {
    minimumFractionDigits: converted < 10 ? 2 : 0,
    maximumFractionDigits: converted < 10 ? 2 : 0,
  })}`;
}

export function formatInrExact(amountInr: number): string {
  return `₹${Math.round(amountInr).toLocaleString('en-IN')}`;
}
