import { Container } from "@/components/layout/container";
import { CartClient } from "@/components/cart/cart-client";

export default function CartPage() {
  // Client component renders the actual cart (needs localStorage state).
  return (
    <Container className="py-4 sm:py-8">
      <div className="space-y-2">
        <h1 className="text-xl font-semibold tracking-tight sm:text-2xl lg:text-3xl">Cart</h1>
        <p className="text-xs text-muted-foreground sm:text-sm">
          Review your items, update quantities, then proceed to checkout.
        </p>
      </div>
      <div className="mt-4 sm:mt-8">
        <CartClient />
      </div>
    </Container>
  );
}

