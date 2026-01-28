import type { Product, ProductCategory, ProductId, ProductReview } from "@/lib/types";

function moneyDollarsToCents(dollars: number) {
  return Math.round(dollars * 100);
}

const img = (src: string, alt: string) => [{ src, alt }];

export const categories: readonly ProductCategory[] = [
  "Candle Molds",
  "Soap Molds",
  "Chocolate Molds",
  "Resin Molds",
  "Wax Seal Molds",
  "Accessories",
] as const;

export const products: readonly Product[] = [
  {
    id: "babies-flowers-mold" satisfies ProductId,
    name: "Baby on Flowers Candle Mold",
    description:
      "Adorable baby design sitting on beautiful flowers. Perfect for creating whimsical candles, soaps, or resin art. Captures every delicate detail with easy-release silicone.",
    priceCents: moneyDollarsToCents(22.99),
    images: img("/2-babies-speeing-on-flowers.webp", "Baby on flowers candle mold"),
    category: "Candle Molds",
    inStock: true,
    rating: 4.9,
    reviewCount: 156,
    specifications: {
      Material: "Premium food-grade silicone",
      "Size": "10 × 8 cm",
      "Depth": "3.5 cm",
      "Max temp": "250°C",
    },
    tags: ["best-seller", "new", "cute"],
  },
  {
    id: "skulls-collection-3pack" satisfies ProductId,
    name: "Skull Collection Mold Set (3-Pack)",
    description:
      "Bold and edgy skull designs in vibrant red and orange tones. Create striking candles, soaps, or resin pieces. Set includes three unique skull variations for variety.",
    priceCents: moneyDollarsToCents(28.50),
    images: img("/3-skulls-red-skin-orange.jpg", "Three skull molds in red and orange"),
    category: "Candle Molds",
    inStock: true,
    rating: 4.7,
    reviewCount: 203,
    specifications: {
      Material: "High-flex silicone",
      "Set includes": "3 different skull designs",
      "Size per mold": "7 × 6 cm",
      "Finish": "Matte with crisp detail",
    },
    tags: ["popular", "gothic", "multi-pack"],
  },
  {
    id: "blue-cat-mold" satisfies ProductId,
    name: "Blue Cat Silicone Mold",
    description:
      "Charming blue cat design perfect for candles, soaps, or chocolate. The vibrant blue finish makes it stand out. Easy release and dishwasher safe.",
    priceCents: moneyDollarsToCents(19.99),
    images: img("/blue-skin-cat.jpg", "Blue cat silicone mold"),
    category: "Candle Molds",
    inStock: true,
    rating: 4.6,
    reviewCount: 128,
    specifications: {
      Material: "Food-grade silicone",
      "Size": "8 × 7 cm",
      "Color": "Blue",
      "Care": "Dishwasher safe",
    },
    tags: ["cute", "colorful"],
  },
  {
    id: "multi-cat-mold-set" satisfies ProductId,
    name: "Multi-Cat Mold Set (3 Colors)",
    description:
      "Three adorable cat molds in blue, red, and yellow. Create a colorful collection of cat-themed candles or soaps. Each mold features unique details and vibrant colors.",
    priceCents: moneyDollarsToCents(34.99),
    images: img("/cat-mold-3-cat-blue-red-yellow.jpg", "Three cat molds in blue, red, and yellow"),
    category: "Candle Molds",
    inStock: true,
    rating: 4.8,
    reviewCount: 187,
    specifications: {
      Material: "Premium silicone",
      "Set includes": "3 cat molds (blue, red, yellow)",
      "Size per mold": "7.5 × 6.5 cm",
      "Colors": "Blue, Red, Yellow",
    },
    tags: ["best-seller", "multi-pack", "colorful"],
  },
  {
    id: "astronaut-candle-mold" satisfies ProductId,
    name: "Cute Astronaut Candle Mold",
    description:
      "Space-themed astronaut design that's out of this world! Perfect for creating unique candles, soaps, or resin art. The detailed astronaut suit captures every feature beautifully.",
    priceCents: moneyDollarsToCents(24.99),
    images: img("/cute-astronot-candle.jpg", "Cute astronaut candle mold"),
    category: "Candle Molds",
    inStock: true,
    rating: 4.9,
    reviewCount: 234,
    specifications: {
      Material: "Food-grade silicone",
      "Size": "9 × 8 cm",
      "Theme": "Space/Astronaut",
      "Detail level": "High",
    },
    tags: ["new", "trending", "space-theme"],
  },
  {
    id: "cat-candles-collection" satisfies ProductId,
    name: "Cute Cat Candles Collection",
    description:
      "Adorable cat-themed candle molds perfect for creating charming candles. Features multiple cat poses and expressions. Great for gift sets and seasonal collections.",
    priceCents: moneyDollarsToCents(27.99),
    images: img("/cute-cat-candles.jpg", "Cute cat candles collection"),
    category: "Candle Molds",
    inStock: true,
    rating: 4.7,
    reviewCount: 198,
    specifications: {
      Material: "Premium silicone",
      "Collection includes": "Multiple cat designs",
      "Size range": "6-9 cm",
      "Release": "Easy",
    },
    tags: ["collection", "cute", "gift"],
  },
  {
    id: "hand-heart-mold" satisfies ProductId,
    name: "Hand Holding Heart Mold",
    description:
      "Romantic and meaningful design featuring hands holding a heart. Perfect for Valentine's Day, weddings, or expressing love. Available in green and pink color variations.",
    priceCents: moneyDollarsToCents(21.99),
    images: img("/cute-green-pink-hand-holding-heart.avif", "Hand holding heart mold in green and pink"),
    category: "Candle Molds",
    inStock: true,
    rating: 4.8,
    reviewCount: 167,
    specifications: {
      Material: "Food-grade silicone",
      "Size": "8.5 × 7 cm",
      "Colors": "Green, Pink",
      "Theme": "Romantic/Love",
    },
    tags: ["romantic", "gift", "valentine"],
  },
  {
    id: "soap-holder-accessory" satisfies ProductId,
    name: "Decorative Soap Holder",
    description:
      "Beautiful and functional soap holder accessory. Keeps your handmade soaps dry and displayed beautifully. Perfect complement to any soap-making setup.",
    priceCents: moneyDollarsToCents(15.99),
    images: img("/soap-holder.avif", "Decorative soap holder accessory"),
    category: "Accessories",
    inStock: true,
    rating: 4.5,
    reviewCount: 89,
    specifications: {
      Material: "Ceramic/Resin",
      "Size": "12 × 8 cm",
      "Function": "Soap drainage and display",
      "Style": "Decorative",
    },
    tags: ["accessory", "functional", "decorative"],
  },
] as const;

export const reviews: readonly ProductReview[] = [
  {
    id: "r-1",
    productId: "babies-flowers-mold",
    author: "Sarah",
    rating: 5,
    title: "Absolutely adorable!",
    body: "The detail on this mold is incredible. My candles came out perfect and the baby design is so cute!",
    createdAtISO: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12).toISOString(),
    verifiedPurchase: true,
  },
  {
    id: "r-2",
    productId: "astronaut-candle-mold",
    author: "Mike",
    rating: 5,
    title: "Out of this world!",
    body: "The astronaut design is amazing. Great quality and easy to use. Highly recommend!",
    createdAtISO: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(),
    verifiedPurchase: true,
  },
  {
    id: "r-3",
    productId: "multi-cat-mold-set",
    author: "Emma",
    rating: 5,
    title: "Love the variety!",
    body: "Three different colored cat molds in one set - perfect for making gift sets. The colors are vibrant and the molds are high quality.",
    createdAtISO: new Date(Date.now() - 1000 * 60 * 60 * 24 * 8).toISOString(),
    verifiedPurchase: true,
  },
] as const;

export function getProductById(productId: string) {
  return products.find((p) => p.id === productId) ?? null;
}

export function getReviewsForProduct(productId: string) {
  return reviews.filter((r) => r.productId === productId);
}

export function getRelatedProducts(productId: string, limit = 4): Product[] {
  const product = getProductById(productId);
  if (!product) return [];
  return products
    .filter((p) => p.id !== productId && p.category === product.category && p.inStock)
    .slice(0, limit) as Product[];
}
