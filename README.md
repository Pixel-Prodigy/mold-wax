## MoldMart (mold-shop)

**MoldMart** is a production-grade **ecommerce storefront demo** for premium molds (wax, soap, resin, chocolate). It includes a filterable product catalog, product detail pages, wishlist, cart, and a fully validated demo checkout flow — built with modern Next.js App Router patterns.

### Live pages / routes

- **Home**: `/`
- **Products (catalog + filters + search)**: `/products`
- **Product detail (PDP)**: `/products/[id]`
- **Cart**: `/cart` (also available as a header cart sheet)
- **Wishlist**: `/wishlist`
- **Checkout (demo)**: `/checkout`

### Features

- **Catalog UX**: category filtering + query search (Amazon-style feel)
- **Product details**: image gallery, specs, reviews, related products
- **Cart**: quantity edits, remove/clear, totals (shipping + estimated tax)
- **Wishlist**: save products and revisit later
- **Checkout**: validated form (Zod + React Hook Form), order summary, “place order” demo action
- **PWA-ready**: `public/manifest.json` + app icons for installability
- **Theme support**: light/dark via `next-themes`
- **UI system**: shadcn/ui components + Tailwind CSS v4 + Radix UI

### Tech stack

- **Framework**: Next.js (App Router)
- **UI**: React, Tailwind CSS v4, shadcn/ui, Radix UI, lucide-react
- **State**: Zustand (cart / wishlist / product filter state)
- **Data fetching**: TanStack React Query (provider wired for scalable API integration)
- **Forms & validation**: React Hook Form + Zod
- **Animations**: Framer Motion

## Getting started

### Prerequisites

- Node.js (recommended: latest LTS)
- Package manager: `pnpm` (recommended), `npm`, or `yarn`

### Install

```bash
pnpm install
```

### Run locally

```bash
pnpm dev
```

Then open `http://localhost:3000`.

### Build & run production

```bash
pnpm build
pnpm start
```

## PWA (icons + manifest)

The app ships with a PWA manifest at `public/manifest.json`. Icons are expected at:

- `public/icon-192.png`
- `public/icon-512.png`
- `public/icon-192-maskable.png`
- `public/icon-512-maskable.png`
- `public/apple-touch-icon.png`

This repo includes an icon generation script:

```bash
pnpm generate:icons
```

If you want notes on manual setup, see `PWA_ICONS_README.md`.

## Project structure (high-level)

```text
src/
  app/
    page.tsx                # landing page
    products/               # catalog + PDP route
    cart/                   # cart page (client state)
    checkout/               # checkout page (form validation)
    wishlist/               # wishlist page (client state)
  components/
    layout/                 # header/footer/theme toggle
    product/                # product cards, filters, PDP sections
    cart/                   # cart sheet + cart UI
    checkout/               # checkout UI
    ui/                     # shadcn/ui components
  lib/
    data/                   # demo product + review data
    store/                  # Zustand stores (cart/wishlist/filters)
    schemas/                # Zod schemas (checkout)
    utils/                  # money, filtering, search, pagination
public/
  manifest.json             # PWA manifest
  images/                   # decorative assets (SVG molds, etc.)
```

## Notes

- **Demo data**: products and reviews live in `src/lib/data/products.ts`.
- **No real payments**: checkout places a mock order and clears the cart.

## Contributing

PRs are welcome. If you’re adding a feature, include a short description and screenshots or a GIF when relevant.

## License

No license file is included yet. If you plan to make this public/open-source, add a `LICENSE` (MIT is a common choice).
