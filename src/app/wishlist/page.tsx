import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { WishlistClient } from "@/components/product/wishlist-client";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Your saved molds.",
};

export default function WishlistPage() {
  return (
    <Container className="py-4 sm:py-8">
      <div className="space-y-2">
        <h1 className="text-xl font-semibold tracking-tight sm:text-2xl lg:text-3xl">Wishlist</h1>
        <p className="text-xs text-muted-foreground sm:text-sm">
          Save molds you love and come back later.
        </p>
      </div>
      <div className="mt-4 sm:mt-8">
        <WishlistClient />
      </div>
    </Container>
  );
}

