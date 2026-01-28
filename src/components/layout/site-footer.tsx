import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Separator } from "@/components/ui/separator";

export function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <Container className="py-6 sm:py-10">
        <div className="grid gap-6 sm:grid-cols-2 sm:gap-8 md:grid-cols-4">
          <div className="space-y-2 sm:col-span-2 md:col-span-1">
            <div className="text-xs font-semibold tracking-tight sm:text-sm">MoldMart</div>
            <p className="text-xs text-muted-foreground sm:text-sm">
              Production-grade storefront demo for premium wax, soap, resin and chocolate molds.
            </p>
          </div>
          <div className="space-y-2">
            <div className="text-xs font-semibold tracking-tight sm:text-sm">Shop</div>
            <ul className="space-y-1 text-xs text-muted-foreground sm:text-sm">
              <li>
                <Link className="hover:text-foreground transition-colors" href="/products">
                  All products
                </Link>
              </li>
              <li>
                <Link className="hover:text-foreground transition-colors" href="/wishlist">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link className="hover:text-foreground transition-colors" href="/cart">
                  Cart
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="text-xs font-semibold tracking-tight sm:text-sm">Support</div>
            <ul className="space-y-1 text-xs text-muted-foreground sm:text-sm">
              <li>
                <a className="hover:text-foreground transition-colors" href="#">
                  Shipping & returns
                </a>
              </li>
              <li>
                <a className="hover:text-foreground transition-colors" href="#">
                  Contact
                </a>
              </li>
              <li>
                <a className="hover:text-foreground transition-colors" href="#">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="text-xs font-semibold tracking-tight sm:text-sm">Legal</div>
            <ul className="space-y-1 text-xs text-muted-foreground sm:text-sm">
              <li>
                <a className="hover:text-foreground transition-colors" href="#">
                  Privacy policy
                </a>
              </li>
              <li>
                <a className="hover:text-foreground transition-colors" href="#">
                  Terms
                </a>
              </li>
            </ul>
          </div>
        </div>
        <Separator className="my-4 sm:my-8" />
        <div className="flex flex-col gap-2 text-[10px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:text-xs">
          <div>© {new Date().getFullYear()} MoldMart. All rights reserved.</div>
          <div className="text-[10px] sm:text-xs">
            Built with Next.js + shadcn/ui. Dummy products & placeholder images for demo.
          </div>
        </div>
      </Container>
    </footer>
  );
}

