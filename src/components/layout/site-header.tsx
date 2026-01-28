"use client";

import * as React from "react";
import Link from "next/link";
import { Heart, Menu, Search, ShoppingCart } from "lucide-react";

import { CartSheet } from "@/components/cart/cart-sheet";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { getCartQuantityTotal, useCartStore } from "@/lib/store/cart-store";
import { useProductFilterStore } from "@/lib/store/product-store";

export function SiteHeader() {
  const lines = useCartStore((s) => s.lines);
  const cartCount = getCartQuantityTotal(lines);

  const query = useProductFilterStore((s) => s.query);
  const setQuery = useProductFilterStore((s) => s.setQuery);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur supports-backdrop-filter:bg-background/55">
      <Container className="flex h-16 items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Logo />
          <nav className="hidden items-center gap-5 md:flex">
            <Link className="text-sm text-muted-foreground transition-colors hover:text-foreground" href="/products">
              Products
            </Link>
            <Link className="text-sm text-muted-foreground transition-colors hover:text-foreground" href="/products?category=Candle%20Molds">
              Candle
            </Link>
            <Link className="text-sm text-muted-foreground transition-colors hover:text-foreground" href="/products?category=Soap%20Molds">
              Soap
            </Link>
            <Link className="text-sm text-muted-foreground transition-colors hover:text-foreground" href="/products?category=Resin%20Molds">
              Resin
            </Link>
          </nav>
        </div>

        <div className="hidden w-full max-w-md items-center gap-2 md:flex">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search molds, shapes, materials..."
              className="pl-10 bg-background/50"
              aria-label="Search products"
            />
          </div>
          <Button asChild variant="secondary" className="shadow-sm">
            <Link href="/products">Browse</Link>
          </Button>
        </div>

        <div className="flex items-center gap-1">
          <Button asChild variant="ghost" size="icon" aria-label="Wishlist" className="hidden sm:flex">
            <Link href="/wishlist">
              <Heart className="size-4" />
            </Link>
          </Button>

          <CartSheet>
            <Button variant="ghost" size="icon" aria-label="Open cart" className="relative">
              <ShoppingCart className="size-4" />
              {cartCount > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 inline-flex min-w-5 items-center justify-center rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-semibold text-primary-foreground">
                  {cartCount}
                </span>
              ) : null}
            </Button>
          </CartSheet>

          <ThemeToggle />

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:max-w-sm">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-1">
                <Button
                  asChild
                  variant="ghost"
                  className="justify-start"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Link href="/products">Products</Link>
                </Button>
                <Button
                  asChild
                  variant="ghost"
                  className="justify-start"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Link href="/products?category=Candle%20Molds">Candle Molds</Link>
                </Button>
                <Button
                  asChild
                  variant="ghost"
                  className="justify-start"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Link href="/products?category=Soap%20Molds">Soap Molds</Link>
                </Button>
                <Button
                  asChild
                  variant="ghost"
                  className="justify-start"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Link href="/products?category=Resin%20Molds">Resin Molds</Link>
                </Button>
                <Separator className="my-2" />
                <Button
                  asChild
                  variant="ghost"
                  className="justify-start"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Link href="/wishlist" className="flex items-center gap-2">
                    <Heart className="size-4" />
                    Wishlist
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="ghost"
                  className="justify-start"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Link href="/cart" className="flex items-center gap-2">
                    <ShoppingCart className="size-4" />
                    Cart
                    {cartCount > 0 && (
                      <span className="ml-auto rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground">
                        {cartCount}
                      </span>
                    )}
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
      <div className="border-t md:hidden">
        <Container className="py-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search molds..."
              className="pl-10 bg-background/50"
              aria-label="Search products"
            />
          </div>
        </Container>
      </div>
    </header>
  );
}

