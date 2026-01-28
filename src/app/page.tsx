import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -left-40 -top-40 size-[520px] rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -right-40 top-40 size-[520px] rounded-full bg-amber-500/10 blur-3xl" />
        </div>

        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
            <div className="space-y-4 sm:space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border bg-background/80 px-3 py-1 text-[11px] text-muted-foreground shadow-sm backdrop-blur">
                <Sparkles className="size-4 text-primary" />
                Loved by makers worldwide
              </div>
              <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-6xl bg-linear-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                Premium molds for wax, soap, resin & chocolate
              </h1>
              <p className="text-pretty max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg">
                Turn your ideas into beautiful candles, soaps, and resin art with studio-grade silicone
                molds — from cute characters to bold geometric pieces.
              </p>
              <div className="flex  gap-2 w-fit">
             
                <Link
                  href="/wishlist"
                  className="inline-flex h-12 items-center justify-center rounded-full border bg-background px-8 text-sm font-semibold transition-all hover:bg-muted hover:scale-105 active:scale-[0.98] touch-manipulation"
                >
                  View wishlist
                </Link>
                <Link
                  href="/products"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:shadow-xl hover:scale-105 active:scale-[0.98] touch-manipulation"
                >
                  Shop molds <ArrowRight className="ml-2 size-4" />
                </Link>
              </div>

              <div className="grid gap-3 text-xs sm:grid-cols-2 sm:text-sm">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-5 shrink-0 text-primary" />
                  <span className="font-medium">Soft, easy-release silicone</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-5 shrink-0 text-primary" />
                  <span className="font-medium">Crisp details & smooth finish</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-5 shrink-0 text-primary" />
                  <span className="font-medium">Designed for repeat pours</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-5 shrink-0 text-primary" />
                  <span className="font-medium">Mobile-first shopping experience</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-3xl bg-muted/40 blur-2xl sm:-inset-6" />
              <div className="grid gap-3 sm:gap-4 sm:grid-cols-2">
                <div className="overflow-hidden rounded-2xl border bg-card sm:rounded-3xl">
                  <div className="relative aspect-4/3 bg-muted">
                    <Image
                      src="/cute-astronot-candle.jpg"
                      alt="Cute astronaut candle mold"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                  <div className="p-3 sm:p-4">
                    <div className="text-xs font-semibold sm:text-sm">Astronaut Candle Mold</div>
                    <div className="text-[10px] text-muted-foreground sm:text-xs">Perfect for space lovers</div>
                  </div>
                </div>
                <div className="overflow-hidden rounded-2xl border bg-card sm:rounded-3xl">
                  <div className="relative aspect-4/3 bg-muted">
                    <Image
                      src="/cute-green-pink-hand-holding-heart.avif"
                      alt="Heart in hand mold"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-3 sm:p-4">
                    <div className="text-xs font-semibold sm:text-sm">Heart-in-Hand Mold</div>
                    <div className="text-[10px] text-muted-foreground sm:text-xs">Gift-ready sentimental designs</div>
                  </div>
                </div>
                <div className="overflow-hidden rounded-2xl border bg-card sm:col-span-2 sm:rounded-3xl">
                  <div className="relative aspect-16/7 bg-muted">
                    <Image
                      src="/cute-cat-candles.jpg"
                      alt="Cute cat candle molds"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-1 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4">
                    <div>
                      <div className="text-xs font-semibold sm:text-sm">Customer-favourite cat molds</div>
                      <div className="text-[10px] text-muted-foreground sm:text-xs">Whimsical, collectible, endlessly giftable</div>
                    </div>
                    <Link
                      href="/products"
                      className="text-xs font-medium text-primary hover:underline sm:text-sm active:scale-[0.98] touch-manipulation"
                    >
                      Browse the catalog
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t bg-background">
        <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground sm:text-xs">
                Featured this week
              </h2>
              <p className="text-xs text-muted-foreground sm:text-sm">
                Hand-picked molds that customers keep coming back for.
              </p>
            </div>
            <Link
              href="/products?sort=featured"
              className="text-xs font-medium text-primary hover:underline sm:text-sm active:scale-[0.98] touch-manipulation"
            >
              View all featured
            </Link>
          </div>

          <div className="mt-4 flex gap-3 overflow-x-auto pb-1 no-scrollbar sm:mt-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible">
            {[
              {
                title: "Statement cat molds",
                href: "/products?category=Candle%20Molds&q=cat",
                image: "/cat-mold-3-cat-blue-red-yellow.jpg",
                pill: "Best sellers",
              },
              {
                title: "Everyday soap bars",
                href: "/products?category=Soap%20Molds",
                image: "/soap-holder.avif",
                pill: "Gift-ready",
              },
              {
                title: "Artful resin pieces",
                href: "/products?category=Resin%20Molds",
                image: "/blue-skin-cat.jpg",
                pill: "For resin pours",
              },
            ].map((f) => (
              <Link
                key={f.title}
                href={f.href}
                className="group min-w-[240px] flex-1 overflow-hidden rounded-2xl border bg-card shadow-sm transition-all hover:shadow-md active:scale-[0.99] touch-manipulation sm:min-w-0"
              >
                <div className="relative aspect-4/3 bg-muted">
                  <Image
                    src={f.image}
                    alt={f.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute left-2 top-2 rounded-full bg-background/80 px-2 py-1 text-[10px] font-medium text-muted-foreground shadow-sm backdrop-blur">
                    {f.pill}
                  </div>
                </div>
                <div className="p-3 sm:p-4">
                  <div className="text-sm font-semibold sm:text-base">{f.title}</div>
                  <div className="mt-1 inline-flex items-center text-[11px] font-medium text-primary sm:text-xs">
                    Shop this collection
                    <ArrowRight className="ml-1 size-3 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t bg-background/60">
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold tracking-tight sm:text-xl lg:text-2xl">Shop by use</h2>
              <p className="text-xs text-muted-foreground sm:text-sm">
                Quickly jump into the catalog with pre-filtered categories.
              </p>
            </div>
            <Link
              href="/products"
              className="text-xs font-medium text-primary hover:underline sm:text-sm active:scale-[0.98] touch-manipulation"
            >
              View all products
            </Link>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {[
              { title: "Candle molds", href: "/products?category=Candle%20Molds", desc: "Geometric, floral and seasonal shapes." },
              { title: "Soap molds", href: "/products?category=Soap%20Molds", desc: "Bars, texture profiles and batch-friendly kits." },
              { title: "Resin molds", href: "/products?category=Resin%20Molds", desc: "Sphere sets and statement décor cavities." },
            ].map((c) => (
              <Link
                key={c.title}
                href={c.href}
                className="group rounded-2xl border bg-card p-4 transition-colors hover:bg-muted/40 active:scale-[0.98] touch-manipulation sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold sm:text-base">{c.title}</div>
                  <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                </div>
                <div className="mt-2 text-xs text-muted-foreground sm:text-sm">{c.desc}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
