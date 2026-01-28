"use client";

import * as React from "react";
import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart-store";
import type { ProductId } from "@/lib/types";
import { cn } from "@/lib/utils";

export function AddToCartButton({
  productId,
  disabled,
  className,
  size = "default",
  variant = "default",
}: {
  productId: ProductId;
  disabled?: boolean;
  className?: string;
  size?: React.ComponentProps<typeof Button>["size"];
  variant?: React.ComponentProps<typeof Button>["variant"];
}) {
  const add = useCartStore((s) => s.add);
  return (
    <Button
      className={cn(
        "touch-manipulation active:scale-[0.98] transition-transform",
        className,
      )}
      size={size}
      variant={variant}
      disabled={disabled}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        add(productId, 1);
        toast.success("Added to cart");
      }}
    >
      <ShoppingCart className="mr-2 size-4" />
      Add to cart
    </Button>
  );
}

