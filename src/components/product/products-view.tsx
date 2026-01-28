"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Filter } from "lucide-react";

import { ProductCard } from "@/components/product/product-card";
import { ProductFilters } from "@/components/product/product-filters";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { products } from "@/lib/data/products";
import { useProductFilterStore } from "@/lib/store/product-store";
import type { SortKey } from "@/lib/store/product-store";
import type { ProductCategory } from "@/lib/types";
import { filterProducts, sortProducts } from "@/lib/utils/product-filtering";
import { paginate } from "@/lib/utils/pagination";

const PAGE_SIZE = 12;
const SORT_KEYS: readonly SortKey[] = ["featured", "price-asc", "price-desc", "rating-desc"] as const;

function parseSortKey(input: string | null | undefined): SortKey {
  if (!input) return "featured";
  return SORT_KEYS.includes(input as SortKey) ? (input as SortKey) : "featured";
}

function setOrDelete(params: URLSearchParams, key: string, value: string | null) {
  if (!value || value.trim().length === 0) params.delete(key);
  else params.set(key, value);
}

export function ProductsView({
  initialCategory,
  initialQuery,
}: {
  initialCategory?: string;
  initialQuery?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();

  const query = useProductFilterStore((s) => s.query);
  const category = useProductFilterStore((s) => s.category);
  const inStockOnly = useProductFilterStore((s) => s.inStockOnly);
  const priceRangeCents = useProductFilterStore((s) => s.priceRangeCents);
  const sort = useProductFilterStore((s) => s.sort);

  const setQuery = useProductFilterStore((s) => s.setQuery);
  const setCategory = useProductFilterStore((s) => s.setCategory);
  const setInStockOnly = useProductFilterStore((s) => s.setInStockOnly);
  const setPriceRangeCents = useProductFilterStore((s) => s.setPriceRangeCents);
  const setSort = useProductFilterStore((s) => s.setSort);

  // Initialize from URL (or server-provided initial values)
  React.useEffect(() => {
    const urlQ = sp.get("q") ?? initialQuery ?? "";
    const urlCategory = sp.get("category") ?? initialCategory ?? "All";
    const urlInStock = sp.get("inStock") === "1";
    const min = sp.get("min") ? Number(sp.get("min")) : undefined;
    const max = sp.get("max") ? Number(sp.get("max")) : undefined;
    const urlSort = parseSortKey(sp.get("sort"));

    setQuery(urlQ);
    setCategory((urlCategory as ProductCategory) ?? "All");
    setInStockOnly(urlInStock);
    if (typeof min === "number" && typeof max === "number" && Number.isFinite(min) && Number.isFinite(max)) {
      setPriceRangeCents([Math.max(0, Math.min(10000, Math.round(min))), Math.max(0, Math.min(10000, Math.round(max)))]);
    }
    setSort(urlSort);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep URL synced (shareable)
  React.useEffect(() => {
    const params = new URLSearchParams(sp.toString());
    setOrDelete(params, "q", query || null);
    setOrDelete(params, "category", category === "All" ? null : category);
    setOrDelete(params, "inStock", inStockOnly ? "1" : null);
    setOrDelete(params, "min", priceRangeCents[0] ? String(priceRangeCents[0]) : null);
    setOrDelete(params, "max", priceRangeCents[1] ? String(priceRangeCents[1]) : null);
    setOrDelete(params, "sort", sort === "featured" ? null : sort);
    // reset page when filters change
    params.delete("page");
    const next = `${pathname}?${params.toString()}`;
    router.replace(next, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, category, inStockOnly, priceRangeCents[0], priceRangeCents[1], sort]);

  const page = Math.max(1, Number(sp.get("page") ?? "1") || 1);

  const filtered = React.useMemo(() => {
    const f = filterProducts(products, { query, category, inStockOnly, priceRangeCents });
    return sortProducts(f, sort);
  }, [query, category, inStockOnly, priceRangeCents, sort]);

  const paged = React.useMemo(() => paginate(filtered, page, PAGE_SIZE), [filtered, page]);

  const goToPage = (p: number) => {
    const params = new URLSearchParams(sp.toString());
    params.set("page", String(p));
    router.push(`${pathname}?${params.toString()}`, { scroll: true });
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[280px_1fr] lg:gap-6">
      <aside className="hidden lg:block">
        <ProductFilters />
      </aside>

      <section className="space-y-4 sm:space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm font-medium text-muted-foreground sm:text-base">
            Showing{" "}
            <span className="font-bold text-foreground tabular-nums">
              {paged.items.length}
            </span>{" "}
            of{" "}
            <span className="font-bold text-foreground tabular-nums">
              {paged.total}
            </span>{" "}
            products
          </div>
          <Sheet>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="outline" size="sm" className="w-full sm:w-auto">
                <Filter className="mr-2 size-4" />
                Filters
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full sm:max-w-sm">
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
              </SheetHeader>
              <div className="mt-6 overflow-y-auto">
                <ProductFilters />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <Separator />

        {paged.total === 0 ? (
          <div className="rounded-xl border bg-card p-6 text-center sm:rounded-2xl sm:p-10">
            <div className="text-sm font-semibold sm:text-base">No results</div>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              Try a different query, adjust your price range, or clear filters.
            </p>
            <div className="mt-4">
              <Button asChild variant="secondary" className="w-full sm:w-auto">
                <Link href="/products">Clear filters</Link>
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:gap-5 xl:grid-cols-4">
            {paged.items.map((p, index) => (
              <ProductCard 
                key={p.id} 
                product={p}
                index={index}
              />
            ))}
          </div>
        )}

        {paged.totalPages > 1 ? (
          <Pagination className="pt-4">
            <PaginationContent className="flex-wrap">
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    goToPage(Math.max(1, paged.page - 1));
                  }}
                  className="touch-manipulation"
                />
              </PaginationItem>
              {Array.from({ length: paged.totalPages }).slice(0, 7).map((_, i) => {
                const p = i + 1;
                return (
                  <PaginationItem key={p}>
                    <PaginationLink
                      href="#"
                      isActive={p === paged.page}
                      onClick={(e) => {
                        e.preventDefault();
                        goToPage(p);
                      }}
                      className="touch-manipulation"
                    >
                      {p}
                    </PaginationLink>
                  </PaginationItem>
                );
              })}
              <PaginationItem>
                <PaginationNext
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    goToPage(Math.min(paged.totalPages, paged.page + 1));
                  }}
                  className="touch-manipulation"
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        ) : null}
      </section>
    </div>
  );
}

