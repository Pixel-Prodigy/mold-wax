"use client";

import * as React from "react";
import { Heart } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useWishlistStore } from "@/lib/store/wishlist-store";
import type { ProductId } from "@/lib/types";

export function WishlistButton({
  productId,
  className,
}: {
  productId: ProductId;
  className?: string;
}) {
  const has = useWishlistStore((s) => s.has(productId));
  const toggle = useWishlistStore((s) => s.toggle);

  return (
    <Button
      variant="ghost"
      size="icon"
      className={`touch-manipulation active:scale-[0.95] ${className || ""}`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(productId);
        toast(has ? "Removed from wishlist" : "Saved to wishlist");
      }}
      aria-label={has ? "Remove from wishlist" : "Add to wishlist"}
    >
      <Heart className="size-4" fill={has ? "currentColor" : "none"} />
    </Button>
  );
}

