import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { CartLine, ProductId } from "@/lib/types";

export interface CartState {
  lines: CartLine[];

  add: (productId: ProductId, quantity?: number) => void;
  remove: (productId: ProductId) => void;
  setQuantity: (productId: ProductId, quantity: number) => void;
  clear: () => void;
}

function clampQty(q: number) {
  if (!Number.isFinite(q)) return 1;
  return Math.max(1, Math.min(99, Math.floor(q)));
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],

      add: (productId, quantity = 1) =>
        set((state) => {
          const q = clampQty(quantity);
          const existing = state.lines.find((l) => l.productId === productId);
          if (existing) {
            return {
              lines: state.lines.map((l) =>
                l.productId === productId ? { ...l, quantity: clampQty(l.quantity + q) } : l,
              ),
            };
          }
          return { lines: [...state.lines, { productId, quantity: q }] };
        }),

      remove: (productId) =>
        set((state) => ({ lines: state.lines.filter((l) => l.productId !== productId) })),

      setQuantity: (productId, quantity) =>
        set((state) => ({
          lines: state.lines.map((l) =>
            l.productId === productId ? { ...l, quantity: clampQty(quantity) } : l,
          ),
        })),

      clear: () => set({ lines: [] }),
    }),
    {
      name: "mold-shop-cart",
      version: 1,
      partialize: (s) => ({ lines: s.lines }),
    },
  ),
);

export function getCartQuantityTotal(lines: CartLine[]) {
  return lines.reduce((acc, l) => acc + l.quantity, 0);
}

