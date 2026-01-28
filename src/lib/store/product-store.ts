import { create } from "zustand";

import type { ProductCategory } from "@/lib/types";

export type SortKey = "featured" | "price-asc" | "price-desc" | "rating-desc";

export interface ProductFilterState {
  query: string;
  category: ProductCategory | "All";
  inStockOnly: boolean;
  priceRangeCents: [number, number];
  sort: SortKey;

  setQuery: (query: string) => void;
  setCategory: (category: ProductCategory | "All") => void;
  setInStockOnly: (v: boolean) => void;
  setPriceRangeCents: (range: [number, number]) => void;
  setSort: (sort: SortKey) => void;
  reset: () => void;
}

export const DEFAULT_PRICE_RANGE_CENTS: [number, number] = [0, 10000];

export const useProductFilterStore = create<ProductFilterState>((set) => ({
  query: "",
  category: "All",
  inStockOnly: false,
  priceRangeCents: DEFAULT_PRICE_RANGE_CENTS,
  sort: "featured",

  setQuery: (query) => set({ query }),
  setCategory: (category) => set({ category }),
  setInStockOnly: (inStockOnly) => set({ inStockOnly }),
  setPriceRangeCents: (priceRangeCents) => set({ priceRangeCents }),
  setSort: (sort) => set({ sort }),
  reset: () =>
    set({
      query: "",
      category: "All",
      inStockOnly: false,
      priceRangeCents: DEFAULT_PRICE_RANGE_CENTS,
      sort: "featured",
    }),
}));

