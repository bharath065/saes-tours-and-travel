import { create } from 'zustand';
import { safeReadStorage, safeWriteStorage } from '@/utils/storage';

const WISHLIST_KEY = 'saes-wishlist';

interface WishlistState {
  savedIds: string[];
  toggle: (packageId: string) => boolean;
  remove: (packageId: string) => void;
  clear: () => void;
  has: (packageId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>((set, get) => ({
  savedIds:
    typeof window !== 'undefined'
      ? safeReadStorage<string[]>(WISHLIST_KEY, ['pkg-kerala-slow', 'pkg-bali-honeymoon'])
      : [],

  toggle: (packageId) => {
    const current = get().savedIds;
    const exists = current.includes(packageId);
    const next = exists ? current.filter((id) => id !== packageId) : [packageId, ...current];
    safeWriteStorage(WISHLIST_KEY, next);
    set({ savedIds: next });
    return !exists;
  },

  remove: (packageId) => {
    const next = get().savedIds.filter((id) => id !== packageId);
    safeWriteStorage(WISHLIST_KEY, next);
    set({ savedIds: next });
  },

  clear: () => {
    safeWriteStorage(WISHLIST_KEY, []);
    set({ savedIds: [] });
  },

  has: (packageId) => get().savedIds.includes(packageId),
}));
