export type ProductCategory =
  | "Candle Molds"
  | "Soap Molds"
  | "Chocolate Molds"
  | "Resin Molds"
  | "Wax Seal Molds"
  | "Accessories";

export type ProductId = string;

export interface ProductImage {
  src: string; // public/ path (e.g. /images/molds/mold-hex.svg)
  alt: string;
}

export interface ProductReview {
  id: string;
  productId: ProductId;
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  body: string;
  createdAtISO: string; // ISO date string
  verifiedPurchase?: boolean;
}

export interface Product {
  id: ProductId;
  name: string;
  description: string;
  priceCents: number;
  images: ProductImage[];
  category: ProductCategory;
  inStock: boolean;
  rating: number; // average (0-5)
  reviewCount: number;
  specifications?: Record<string, string>;
  tags?: string[];
}

export interface CartLine {
  productId: ProductId;
  quantity: number;
}

