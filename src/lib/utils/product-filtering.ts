import type { Product, ProductCategory } from "@/lib/types";
import { includesAllTokens, normalizeQuery } from "@/lib/utils/search";
import type { SortKey } from "@/lib/store/product-store";

export function filterProducts(
  all: readonly Product[],
  opts: {
    query: string;
    category: ProductCategory | "All";
    inStockOnly: boolean;
    priceRangeCents: [number, number];
  },
) {
  const q = normalizeQuery(opts.query);
  const tokens = q.length ? q.split(/\s+/).filter(Boolean) : [];
  const [minC, maxC] = opts.priceRangeCents;

  return all.filter((p) => {
    if (opts.category !== "All" && p.category !== opts.category) return false;
    if (opts.inStockOnly && !p.inStock) return false;
    if (p.priceCents < minC || p.priceCents > maxC) return false;

    if (tokens.length) {
      const haystack = `${p.name} ${p.description} ${p.category} ${(p.tags ?? []).join(" ")} ${Object.values(p.specifications ?? {}).join(" ")}`;
      if (!includesAllTokens(haystack, tokens)) return false;
    }

    return true;
  });
}

export function sortProducts(products: readonly Product[], sort: SortKey) {
  const copy = [...products];
  switch (sort) {
    case "price-asc":
      copy.sort((a, b) => a.priceCents - b.priceCents);
      return copy;
    case "price-desc":
      copy.sort((a, b) => b.priceCents - a.priceCents);
      return copy;
    case "rating-desc":
      copy.sort((a, b) => b.rating - a.rating);
      return copy;
    case "featured":
    default:
      copy.sort((a, b) => {
        const aBoost = (a.tags ?? []).includes("best-seller") ? 2 : 0;
        const bBoost = (b.tags ?? []).includes("best-seller") ? 2 : 0;
        const aScore = a.rating + aBoost + Math.min(1, a.reviewCount / 200);
        const bScore = b.rating + bBoost + Math.min(1, b.reviewCount / 200);
        return bScore - aScore;
      });
      return copy;
  }
}

