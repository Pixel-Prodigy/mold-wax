"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getProductById } from "@/lib/data/products";
import { useCartStore } from "@/lib/store/cart-store";
import { formatMoney } from "@/lib/utils/money";

export function CartClient() {
  const lines = useCartStore((s) => s.lines);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const remove = useCartStore((s) => s.remove);
  const clear = useCartStore((s) => s.clear);

  const items = lines
    .map((l) => {
      const product = getProductById(l.productId);
      if (!product) return null;
      return { line: l, product };
    })
    .filter(Boolean) as Array<{ line: { productId: string; quantity: number }; product: NonNullable<ReturnType<typeof getProductById>> }>;

  const subtotalCents = items.reduce((acc, it) => acc + it.product.priceCents * it.line.quantity, 0);
  const shippingCents = subtotalCents > 7500 ? 0 : items.length > 0 ? 599 : 0;
  const taxCents = Math.round(subtotalCents * 0.08);
  const totalCents = subtotalCents + shippingCents + taxCents;

  if (items.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-4 py-16 text-center">
          <div className="text-base font-semibold">Your cart is empty</div>
          <p className="text-sm text-muted-foreground">Browse the catalog and add a few molds.</p>
          <Button asChild>
            <Link href="/products">Browse products</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="flex flex-col p-4 sm:p-6">
        <div className="flex-1 space-y-3 sm:space-y-4">
          {items.map(({ line, product }) => (
            <div key={product.id} className="flex gap-2 sm:gap-3">
              <div className="relative size-16 shrink-0 overflow-hidden rounded-lg border bg-muted sm:size-20 sm:rounded-xl">
                <Image
                  src={product.images[0]?.src ?? "/images/molds/mold-hex.svg"}
                  alt={product.images[0]?.alt ?? product.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <Link className="line-clamp-1 text-sm font-medium hover:underline sm:text-base" href={`/products/${product.id}`}>
                      {product.name}
                    </Link>
                    <div className="text-[10px] text-muted-foreground sm:text-xs">
                      {formatMoney(product.priceCents)} • {product.category}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0 touch-manipulation sm:h-10 sm:w-10"
                    onClick={() => {
                      remove(product.id);
                      toast("Removed from cart");
                    }}
                    aria-label={`Remove ${product.name}`}
                  >
                    <Trash2 className="size-3.5 sm:size-4" />
                  </Button>
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 sm:mt-3 sm:gap-3">
                  <div className="inline-flex items-center gap-0.5 rounded-lg border bg-background p-0.5 sm:gap-1 sm:p-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 touch-manipulation sm:h-8 sm:w-8"
                      onClick={() => setQuantity(product.id, Math.max(1, line.quantity - 1))}
                      aria-label="Decrease quantity"
                    >
                      <Minus className="size-3 sm:size-4" />
                    </Button>
                    <div className="w-8 text-center text-xs tabular-nums sm:w-10 sm:text-sm">{line.quantity}</div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 touch-manipulation sm:h-8 sm:w-8"
                      onClick={() => setQuantity(product.id, line.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus className="size-3 sm:size-4" />
                    </Button>
                  </div>
                  <div className="text-xs font-semibold tabular-nums sm:text-sm">
                    {formatMoney(product.priceCents * line.quantity)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 sm:mt-6 sm:pt-6">
          <Separator className="mb-3 sm:mb-4" />
          <div className="space-y-2 text-xs sm:text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="tabular-nums">{formatMoney(subtotalCents)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span className="tabular-nums">
                {shippingCents === 0 ? "Free" : formatMoney(shippingCents)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Estimated tax</span>
              <span className="tabular-nums">{formatMoney(taxCents)}</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between text-sm font-semibold sm:text-base">
              <span>Total</span>
              <span className="tabular-nums">{formatMoney(totalCents)}</span>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2 sm:mt-6">
            <Button asChild className="w-full h-11 touch-manipulation active:scale-[0.98]">
              <Link href="/checkout">Checkout</Link>
            </Button>
            <div className="flex gap-2 w-full">
              <Button asChild variant="secondary" className="flex-1 h-11 touch-manipulation active:scale-[0.98]">
                <Link href="/cart">View cart</Link>
              </Button>
              <Button
                variant="outline"
                className="flex-1 h-11 touch-manipulation active:scale-[0.98]"
                onClick={() => {
                  clear();
                  toast("Cart cleared");
                }}
              >
                Clear
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

