"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { getProductById } from "@/lib/data/products";
import { useCartStore } from "@/lib/store/cart-store";
import { formatMoney } from "@/lib/utils/money";

export function CartSheet({ children }: { children: React.ReactNode }) {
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

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="flex w-full flex-col bg-background sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="size-4" />
            Cart
          </SheetTitle>
        </SheetHeader>

        <div className="relative z-10 mt-4 flex-1 overflow-auto bg-background px-5 sm:mt-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <div className="rounded-xl border bg-card p-4 sm:rounded-2xl sm:p-6">
                <div className="text-sm font-semibold sm:text-base">Your cart is empty</div>
                <div className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  Add a few molds to get started.
                </div>
                <div className="mt-4">
                  <Button asChild className="w-full h-11 touch-manipulation active:scale-[0.98] sm:w-auto">
                    <Link href="/products">Browse products</Link>
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3 sm:space-y-4">
              {items.map(({ line, product }) => (
                <div key={product.id} className="flex gap-2 sm:gap-3">
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-lg border bg-muted sm:size-16">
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
                        <div className="truncate text-xs font-medium sm:text-sm">{product.name}</div>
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
                        aria-label={`Remove ${product.name} from cart`}
                      >
                        <Trash2 className="size-3.5 sm:size-4" />
                      </Button>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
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
                        <div className="w-7 text-center text-xs tabular-nums sm:w-8 sm:text-sm">{line.quantity}</div>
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
          )}
        </div>

        <div className="relative z-10 shrink-0 bg-background px-5 pt-4 sm:pt-6">
          {items.length > 0 && (
            <>
              <Separator className="mb-3 sm:mb-4" />
              <div className="space-y-2 text-xs sm:text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-muted-foreground shrink-0">Subtotal</span>
                  <span className="tabular-nums text-foreground shrink-0">{formatMoney(subtotalCents)}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-muted-foreground shrink-0">Shipping</span>
                  <span className="tabular-nums text-foreground shrink-0">
                    {shippingCents === 0 ? "Free" : formatMoney(shippingCents)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-muted-foreground shrink-0">Estimated tax</span>
                  <span className="tabular-nums text-foreground shrink-0">{formatMoney(taxCents)}</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between gap-3 text-sm font-semibold sm:text-base">
                  <span className="shrink-0">Total</span>
                  <span className="tabular-nums text-foreground shrink-0">{formatMoney(totalCents)}</span>
                </div>
              </div>
            </>
          )}

          <SheetFooter className="mt-3 flex-col gap-2 sm:mt-4 sm:flex-col">
            <Button asChild disabled={items.length === 0} className="w-full h-11 touch-manipulation active:scale-[0.98]">
              <Link href="/checkout">Checkout</Link>
            </Button>
            <div className="flex gap-2 w-full">
              <Button asChild variant="secondary" className="flex-1 h-11 touch-manipulation active:scale-[0.98]">
                <Link href="/cart">View cart</Link>
              </Button>
              <Button
                variant="outline"
                className="flex-1 h-11 touch-manipulation active:scale-[0.98]"
                disabled={items.length === 0}
                onClick={() => {
                  clear();
                  toast("Cart cleared");
                }}
              >
                Clear
              </Button>
            </div>
          </SheetFooter>
        </div>
      </SheetContent>
    </Sheet>
  );
}

