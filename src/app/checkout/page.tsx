import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { CheckoutClient } from "@/components/checkout/checkout-client";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your order.",
};

export default function CheckoutPage() {
  return (
    <Container className="py-4 sm:py-8">
      <div className="space-y-2">
        <h1 className="text-xl font-semibold tracking-tight sm:text-2xl lg:text-3xl">Checkout</h1>
        <p className="text-xs text-muted-foreground sm:text-sm">
          Demo checkout: validate details, review your order, and place a mock order.
        </p>
      </div>
      <div className="mt-4 sm:mt-8">
        <CheckoutClient />
      </div>
    </Container>
  );
}

