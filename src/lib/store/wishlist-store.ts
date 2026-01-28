import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { ProductId } from "@/lib/types";

export interface WishlistState {
  ids: ProductId[];

  toggle: (productId: ProductId) => void;
  has: (productId: ProductId) => boolean;
  clear: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],

      toggle: (productId) =>
        set((state) => {
          const exists = state.ids.includes(productId);
          return { ids: exists ? state.ids.filter((id) => id !== productId) : [...state.ids, productId] };
        }),

      has: (productId) => get().ids.includes(productId),

      clear: () => set({ ids: [] }),
    }),
    {
      name: "mold-shop-wishlist",
      version: 1,
      partialize: (s) => ({ ids: s.ids }),
    },
  ),
);

