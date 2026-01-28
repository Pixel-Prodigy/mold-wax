"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Lock, ShoppingCart } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCartStore } from "@/lib/store/cart-store";
import type { ProductId } from "@/lib/types";

const QTY_OPTIONS = Array.from({ length: 10 }, (_, i) => i + 1);

export function ProductPurchaseBox({
  productId,
  inStock,
  className,
}: {
  productId: ProductId;
  inStock: boolean;
  className?: string;
}) {
  const router = useRouter();
  const add = useCartStore((s) => s.add);
  const [quantity, setQuantity] = React.useState(1);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    add(productId, quantity);
    toast.success(`Added ${quantity} to cart`);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!inStock) return;
    add(productId, quantity);
    router.push("/checkout");
  };

  return (
    <div className={className}>
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <span className="text-xs font-medium text-muted-foreground sm:text-sm">Qty</span>
        <Select
          value={String(quantity)}
          onValueChange={(v) => setQuantity(Number(v))}
          disabled={!inStock}
        >
          <SelectTrigger className="h-10 w-16 sm:w-20" size="default">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {QTY_OPTIONS.map((n) => (
              <SelectItem key={n} value={String(n)}>
                {n}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:gap-3">
        <Button
          variant="outline"
          size="lg"
          disabled={!inStock}
          onClick={handleAddToCart}
          className="h-11 w-full touch-manipulation active:scale-[0.98] sm:w-auto sm:flex-1"
        >
          <ShoppingCart className="mr-2 size-4" />
          Add to cart
        </Button>
        <Button
          size="lg"
          disabled={!inStock}
          onClick={inStock ? handleBuyNow : undefined}
          className="h-11 w-full touch-manipulation active:scale-[0.98] sm:w-auto sm:flex-1"
        >
          Buy now
        </Button>
      </div>

      <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
        <Lock className="size-3.5 shrink-0" />
        <span>Secure transaction</span>
      </div>
    </div>
  );
}
