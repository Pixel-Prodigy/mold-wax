"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Lock } from "lucide-react";
import { toast } from "sonner";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { getProductById } from "@/lib/data/products";
import { useCartStore } from "@/lib/store/cart-store";
import { CheckoutSchema, type CheckoutValues } from "@/lib/schemas/checkout";
import { formatMoney } from "@/lib/utils/money";

export function CheckoutClient() {
  const lines = useCartStore((s) => s.lines);
  const clear = useCartStore((s) => s.clear);

  const items = lines
    .map((l) => {
      const product = getProductById(l.productId);
      if (!product) return null;
      return { line: l, product };
    })
    .filter(Boolean) as Array<{ line: { productId: string; quantity: number }; product: NonNullable<ReturnType<typeof getProductById>> }>;

  const subtotalCents = items.reduce((acc, it) => acc + it.product.priceCents * it.line.quantity, 0);
  const [shippingSpeed, setShippingSpeed] = React.useState<"standard" | "express">("standard");
  const shippingCents =
    items.length === 0 ? 0 : shippingSpeed === "express" ? 1499 : subtotalCents > 7500 ? 0 : 599;
  const taxCents = Math.round(subtotalCents * 0.08);
  const totalCents = subtotalCents + shippingCents + taxCents;

  const form = useForm<CheckoutValues>({
    resolver: zodResolver(CheckoutSchema),
    defaultValues: {
      email: "",
      phone: "",
      firstName: "",
      lastName: "",
      address1: "",
      address2: "",
      city: "",
      state: "",
      postalCode: "",
      country: "United States",
      shippingSpeed: "standard",
    },
  });

  const onSubmit = (values: CheckoutValues) => {
    if (items.length === 0) {
      toast("Your cart is empty");
      return;
    }
    // Demo order placement
    toast.success(`Order placed (demo) — confirmation sent to ${values.email}`);
    clear();
  };

  if (items.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-4 py-16 text-center">
          <div className="text-base font-semibold">Your cart is empty</div>
          <p className="text-sm text-muted-foreground">
            Add products to your cart before checking out.
          </p>
          <Button asChild>
            <Link href="/products">Browse products</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_400px] lg:gap-6">
      <Card>
        <CardHeader className="p-4 sm:p-6">
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <Lock className="size-4" />
            Shipping & contact
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 sm:p-6">
          <Form {...form}>
            <form className="grid gap-3 sm:gap-4" onSubmit={form.handleSubmit(onSubmit)} noValidate>
              <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>First name</FormLabel>
                      <FormControl>
                        <Input {...field} autoComplete="given-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Last name</FormLabel>
                      <FormControl>
                        <Input {...field} autoComplete="family-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs sm:text-sm">Email</FormLabel>
                      <FormControl>
                        <Input {...field} type="email" autoComplete="email" className="h-10 sm:h-11" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs sm:text-sm">Phone</FormLabel>
                      <FormControl>
                        <Input {...field} autoComplete="tel" className="h-10 sm:h-11" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="address1"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Address</FormLabel>
                    <FormControl>
                      <Input {...field} autoComplete="address-line1" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="address2"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Apartment / suite (optional)</FormLabel>
                    <FormControl>
                      <Input {...field} autoComplete="address-line2" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
                <FormField
                  control={form.control}
                  name="city"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs sm:text-sm">City</FormLabel>
                      <FormControl>
                        <Input {...field} autoComplete="address-level2" className="h-10 sm:h-11" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="state"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs sm:text-sm">State</FormLabel>
                      <FormControl>
                        <Input {...field} autoComplete="address-level1" className="h-10 sm:h-11" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="postalCode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs sm:text-sm">Postal code</FormLabel>
                      <FormControl>
                        <Input {...field} autoComplete="postal-code" className="h-10 sm:h-11" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="country"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Country</FormLabel>
                    <FormControl>
                      <Input {...field} autoComplete="country-name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid gap-2 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="shippingSpeed"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs sm:text-sm">Shipping</FormLabel>
                      <Select
                        value={field.value}
                        onValueChange={(v) => {
                          field.onChange(v);
                          const speed = v === "express" ? "express" : "standard";
                          setShippingSpeed(speed);
                        }}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full h-10 sm:h-11">
                            <SelectValue placeholder="Select shipping" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="standard">Standard</SelectItem>
                          <SelectItem value="express">Express</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex items-end">
                  <Button type="submit" className="w-full h-11 touch-manipulation active:scale-[0.98]">
                    Place order
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[10px] text-muted-foreground sm:text-xs">
                <CheckCircle2 className="size-3 shrink-0 sm:size-4" />
                <span>Secure checkout UI (demo). No payment is processed.</span>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card className="h-fit lg:sticky lg:top-24 lg:self-start">
        <CardHeader className="p-4 sm:p-6">
          <CardTitle className="text-lg sm:text-xl">Order summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 p-4 sm:space-y-4 sm:p-6">
          <div className="space-y-2 sm:space-y-3">
            {items.map(({ line, product }) => (
              <div key={product.id} className="flex gap-2 sm:gap-3">
                <div className="relative size-12 shrink-0 overflow-hidden rounded-lg border bg-muted sm:size-14">
                  <Image
                    src={product.images[0]?.src ?? "/images/molds/mold-hex.svg"}
                    alt={product.images[0]?.alt ?? product.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="line-clamp-1 text-xs font-medium sm:text-sm">{product.name}</div>
                  <div className="text-[10px] text-muted-foreground sm:text-xs">
                    Qty {line.quantity} • {formatMoney(product.priceCents)}
                  </div>
                </div>
                <div className="text-xs font-semibold tabular-nums sm:text-sm">
                  {formatMoney(product.priceCents * line.quantity)}
                </div>
              </div>
            ))}
          </div>
          <Separator />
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
          <Button asChild variant="secondary" className="w-full h-11 touch-manipulation active:scale-[0.98]">
            <Link href="/cart">Back to cart</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

