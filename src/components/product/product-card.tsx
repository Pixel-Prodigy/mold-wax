"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { AddToCartButton } from "@/components/product/add-to-cart-button";
import { StarRating } from "@/components/product/star-rating";
import { WishlistButton } from "@/components/product/wishlist-button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { formatMoney } from "@/lib/utils/money";
import type { Product } from "@/lib/types";

export function ProductCard({
  product,
  className,
  index = 0,
}: {
  product: Product;
  className?: string;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="h-full"
    >
      <Link
        href={`/products/${product.id}`}
        aria-label={product.name}
        className="block h-full"
      >
        <Card
          className={cn(
            "group relative flex h-full flex-col overflow-hidden rounded-2xl border-border/60 bg-linear-to-br from-card via-card to-card/95 shadow-md transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 active:scale-[0.97] touch-manipulation sm:rounded-3xl",
            "before:absolute before:inset-0 before:bg-linear-to-br before:from-primary/0 before:via-primary/0 before:to-primary/0 before:transition-all before:duration-500 hover:before:from-primary/5 hover:before:via-primary/3 hover:before:to-primary/5",
            className,
          )}
        >
          <CardHeader className="p-0">
            <div className="relative h-40 overflow-hidden bg-linear-to-br from-muted/50 to-muted sm:h-48">
              <Image
                src={product.images[0]?.src ?? "/images/molds/mold-hex.svg"}
                alt={product.images[0]?.alt ?? product.name}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                priority={false}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>
            <div className="absolute left-2 top-2 z-10 flex flex-wrap items-start gap-1.5 sm:gap-2 max-w-[calc(100%-3.5rem)] pr-2">
              <Badge
                variant="secondary"
                className="bg-background/90 backdrop-blur-md text-[10px] font-medium shadow-sm sm:text-xs border border-border/50"
              >
                {product.category}
              </Badge>
              {product.tags?.includes("best-seller") && (
                <Badge className="bg-primary text-primary-foreground text-[10px] font-medium shadow-sm sm:text-xs">
                  Best Seller
                </Badge>
              )}
              {product.tags?.includes("new") && (
                <Badge className="bg-green-500 text-white text-[10px] font-medium shadow-sm sm:text-xs">
                  New
                </Badge>
              )}
              {!product.inStock ? (
                <Badge variant="destructive" className="text-[10px] font-medium shadow-sm sm:text-xs">
                  Out of stock
                </Badge>
              ) : null}
            </div>
            <div className="absolute right-2 top-2 z-20 shrink-0">
              <WishlistButton
                productId={product.id}
                className="bg-background/90 backdrop-blur-md shadow-md border border-border/50 hover:bg-background transition-all duration-200 hover:scale-110"
              />
            </div>
          </CardHeader>
          <CardContent className="flex-1 space-y-2 p-2.5 sm:p-4">
            <div className="space-y-1 min-w-0">
              <div
                className="block truncate text-sm font-semibold tracking-tight hover:text-primary transition-colors duration-200 sm:text-base"
                title={product.name}
              >
                {product.name}
              </div>
              <p
                className="min-h-10 text-xs leading-snug text-muted-foreground sm:min-h-11 line-clamp-3 sm:text-sm"
                title={product.description}
              >
                {product.description}
              </p>
            </div>
            <div className="flex items-center gap-2 min-w-0">
              <StarRating rating={product.rating} count={product.reviewCount} />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col items-stretch gap-2 p-2.5 pt-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-4 min-w-0">
            <div className="flex flex-row items-baseline justify-between gap-1 min-w-0 shrink sm:flex-col sm:items-start">
              <div className="text-base font-bold tabular-nums text-foreground sm:text-lg truncate">
                {formatMoney(product.priceCents)}
              </div>
              {product.reviewCount > 0 && (
                <div className="text-[10px] text-muted-foreground sm:text-xs truncate">
                  {product.reviewCount} reviews
                </div>
              )}
            </div>
            <AddToCartButton
              productId={product.id}
              disabled={!product.inStock}
              variant="default"
              className="h-9 w-full px-3 text-xs shadow-md hover:shadow-lg transition-shadow duration-200 sm:h-10 sm:w-auto sm:px-4 sm:text-sm"
            />
          </CardFooter>
        </Card>
      </Link>
    </motion.div>
  );
}

