"use client";

import * as React from "react";
import { X } from "lucide-react";

import { categories } from "@/lib/data/products";
import { useProductFilterStore } from "@/lib/store/product-store";
import type { ProductCategory } from "@/lib/types";
import type { SortKey } from "@/lib/store/product-store";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { formatMoney } from "@/lib/utils/money";

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "rating-desc", label: "Top rated" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
] as const;

function isSortKey(v: string): v is SortKey {
  return (sortOptions as readonly { value: SortKey; label: string }[]).some((o) => o.value === v);
}

export function ProductFilters() {
  const category = useProductFilterStore((s) => s.category);
  const setCategory = useProductFilterStore((s) => s.setCategory);
  const inStockOnly = useProductFilterStore((s) => s.inStockOnly);
  const setInStockOnly = useProductFilterStore((s) => s.setInStockOnly);
  const range = useProductFilterStore((s) => s.priceRangeCents);
  const setRange = useProductFilterStore((s) => s.setPriceRangeCents);
  const sort = useProductFilterStore((s) => s.sort);
  const setSort = useProductFilterStore((s) => s.setSort);
  const reset = useProductFilterStore((s) => s.reset);

  const [min, max] = range;

  return (
    <div className="rounded-2xl border bg-card">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="text-sm font-semibold">Filters</div>
        <Button variant="ghost" size="sm" onClick={reset}>
          <X className="mr-2 size-4" />
          Reset
        </Button>
      </div>
      <Separator />
      <div className="space-y-6 p-4">
        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground">Category</Label>
          <Select
            value={category}
            onValueChange={(v) => setCategory(v as ProductCategory | "All")}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All</SelectItem>
              {categories.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground">Sort</Label>
          <Select
            value={sort}
            onValueChange={(v) => {
              if (isSortKey(v)) setSort(v);
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Sort" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Price range</Label>
            <div className="text-xs tabular-nums text-muted-foreground">
              {formatMoney(min)} – {formatMoney(max)}
            </div>
          </div>
          <Slider
            value={[min, max]}
            min={0}
            max={10000}
            step={50}
            onValueChange={(v) => setRange([v[0] ?? 0, v[1] ?? 0])}
          />
        </div>

        <div className="flex items-center gap-2">
          <Checkbox
            id="in-stock"
            checked={inStockOnly}
            onCheckedChange={(v) => setInStockOnly(Boolean(v))}
          />
          <Label htmlFor="in-stock" className="text-sm">
            In stock only
          </Label>
        </div>
      </div>
    </div>
  );
}

