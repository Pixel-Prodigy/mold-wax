import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { ProductsView } from "@/components/product/products-view";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse premium molds by category, rating and price.",
};

export default function ProductsPage({
  searchParams,
}: {
  searchParams?: Record<string, string | string[] | undefined>;
}) {
  const categoryParam =
    typeof searchParams?.category === "string" ? searchParams?.category : undefined;
  const qParam = typeof searchParams?.q === "string" ? searchParams?.q : undefined;

  return (
    <div className="border-b">
      <Container className="py-6 sm:py-10">
        <div className="space-y-2">
          <h1 className="text-xl font-semibold tracking-tight sm:text-2xl lg:text-3xl">Products</h1>
          <p className="text-xs text-muted-foreground sm:text-sm">
            Shop wax molds, soap molds, resin molds, chocolate molds, and accessories.
          </p>
        </div>
      </Container>
      <Container className="pb-6 sm:pb-10">
        <ProductsView initialCategory={categoryParam} initialQuery={qParam} />
      </Container>
    </div>
  );
}

