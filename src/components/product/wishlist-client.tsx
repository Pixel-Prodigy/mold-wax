"use client";

import Link from "next/link";

import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/data/products";
import { useWishlistStore } from "@/lib/store/wishlist-store";

export function WishlistClient() {
  const ids = useWishlistStore((s) => s.ids);
  const items = products.filter((p) => ids.includes(p.id));

  if (ids.length === 0) {
    return (
      <div className="rounded-xl border bg-card p-6 text-center sm:rounded-2xl sm:p-10">
        <div className="text-sm font-semibold sm:text-base">No saved items</div>
        <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
          Tap the heart on any product to save it here.
        </p>
        <div className="mt-4">
          <Button asChild className="w-full h-11 touch-manipulation active:scale-[0.98] sm:w-auto">
            <Link href="/products">Browse products</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
      {items.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

