import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight, Package, Truck } from "lucide-react";

import { Container } from "@/components/layout/container";
import { ProductImageGallery } from "@/components/product/product-image-gallery";
import { ProductPurchaseBox } from "@/components/product/product-purchase-box";
import { ProductCard } from "@/components/product/product-card";
import { StarRating } from "@/components/product/star-rating";
import { WishlistButton } from "@/components/product/wishlist-button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ReviewSection } from "@/components/product/review-section";
import {
  getProductById,
  getRelatedProducts,
  getReviewsForProduct,
  products,
} from "@/lib/data/products";
import { formatMoney } from "@/lib/utils/money";

export function generateStaticParams() {
  return products.slice(0, 20).map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: product.images?.[0]?.src ? [{ url: product.images[0].src }] : undefined,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  const reviews = getReviewsForProduct(product.id);
  const related = getRelatedProducts(product.id, 4);
  const categoryQuery = encodeURIComponent(product.category);

  return (
    <Container className="py-4 sm:py-8">
      <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground sm:gap-2 sm:text-sm">
        <Link className="hover:text-foreground transition-colors" href="/products">
          Products
        </Link>
        <ChevronRight className="size-3 sm:size-4" />
        <Link
          className="hover:text-foreground transition-colors"
          href={`/products?category=${categoryQuery}`}
        >
          {product.category}
        </Link>
        <ChevronRight className="size-3 sm:size-4" />
        <span className="truncate">{product.name}</span>
      </div>

      <div className="mt-4 grid items-start gap-6 sm:mt-6 sm:gap-8 lg:grid-cols-2">
        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <div className="p-2 sm:p-3">
              <ProductImageGallery
                images={product.images}
                alt={product.images[0]?.alt ?? product.name}
                overlay={
                  <>
                    <div className="absolute left-2 top-2 z-10 flex items-center gap-1.5 sm:left-3 sm:top-3 sm:gap-2">
                      <Badge variant="secondary" className="bg-background/80 backdrop-blur text-[10px] sm:text-xs">
                        {product.category}
                      </Badge>
                      {!product.inStock ? (
                        <Badge variant="destructive" className="text-[10px] sm:text-xs">
                          Out of stock
                        </Badge>
                      ) : null}
                    </div>
                    <div className="absolute right-2 top-2 z-10 sm:right-3 sm:top-3">
                      <WishlistButton
                        productId={product.id}
                        className="bg-background/80 backdrop-blur"
                      />
                    </div>
                  </>
                }
              />
            </div>
          </CardContent>
        </Card>

        <div className="space-y-3 sm:space-y-4">
          <div>
            <h1 className="text-xl font-semibold tracking-tight sm:text-2xl lg:text-3xl">
              {product.name}
            </h1>
            <p className="mt-2 text-xs text-muted-foreground sm:text-sm">{product.description}</p>
          </div>

          <StarRating rating={product.rating} count={product.reviewCount} />

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="text-xl font-semibold tabular-nums sm:text-2xl">
              {formatMoney(product.priceCents)}
            </div>
            <span className="text-xs text-muted-foreground sm:text-sm">
              {product.inStock ? "Ready to ship" : "Currently unavailable"}
            </span>
          </div>

          <div className="rounded-lg border bg-muted/50 p-3 sm:p-4">
            <div className="grid gap-2 text-xs sm:grid-cols-2 sm:gap-3 sm:text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Truck className="size-4 shrink-0" />
                <span>Ships from Mold Shop</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Package className="size-4 shrink-0" />
                <span>
                  {product.inStock
                    ? "Delivery in 3–5 business days"
                    : "Temporarily unavailable"}
                </span>
              </div>
            </div>
          </div>

          <ProductPurchaseBox
            productId={product.id}
            inStock={product.inStock}
          />

          <Separator />

          <Tabs defaultValue="details">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="details" className="text-xs sm:text-sm">
                Details
              </TabsTrigger>
              <TabsTrigger value="specs" className="text-xs sm:text-sm">
                Specs
              </TabsTrigger>
              <TabsTrigger value="reviews" className="text-xs sm:text-sm">
                Reviews
              </TabsTrigger>
            </TabsList>
            <TabsContent value="details" className="pt-3 sm:pt-4">
              <div className="prose prose-sm max-w-none dark:prose-invert">
                <ul className="text-xs sm:text-sm">
                  <li>Flexible silicone for clean demolding</li>
                  <li>Designed for repeat pours and consistent geometry</li>
                  <li>Easy to wash and store</li>
                </ul>
              </div>
            </TabsContent>
            <TabsContent value="specs" className="pt-3 sm:pt-4">
              {product.specifications ? (
                <div className="grid gap-2 sm:grid-cols-2">
                  {Object.entries(product.specifications).map(([k, v]) => (
                    <div
                      key={k}
                      className="rounded-lg border bg-card px-3 py-2 sm:rounded-xl sm:px-4 sm:py-3"
                    >
                      <div className="text-[10px] text-muted-foreground sm:text-xs">{k}</div>
                      <div className="text-xs font-medium sm:text-sm">{v}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-xs text-muted-foreground sm:text-sm">
                  No specifications provided.
                </div>
              )}
            </TabsContent>
            <TabsContent value="reviews" className="pt-3 sm:pt-4">
              <ReviewSection productId={product.id} initialReviews={reviews} />
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {related.length > 0 && (
        <>
          <Separator className="mt-8 sm:mt-12" />
          <section className="mt-6 sm:mt-8">
            <h2 className="text-base font-semibold tracking-tight sm:text-lg">
              Customers also viewed
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        </>
      )}
    </Container>
  );
}
