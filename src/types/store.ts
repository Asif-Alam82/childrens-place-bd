export type Locale = "en" | "bn";

export interface LocalizedText {
  en: string;
  bn?: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  isPlaceholder?: boolean;
}

export type ProductBadge = "new" | "bestseller" | "festive" | "sale" | "winter" | null;
export type AgeBracket = "0-2Y" | "2-5Y" | "6-9Y" | "10-14Y";
export type ProductCategory = "baby" | "boys" | "girls" | "accessories";
export type GenderTag = "Baby" | "Boys" | "Girls" | "Unisex";

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText;
  category: ProductCategory;
  gender: GenderTag;
  productType: "clothing" | "accessories";
  collections: string[];
  ageGroups: AgeBracket[];
  sizes: string[];
  colors: ProductColor[];
  price: number;
  salePrice: number | null;
  inStock: boolean;
  stockCount: number;
  fabric: LocalizedText;
  care: LocalizedText;
  images: ProductImage[];
  badge: ProductBadge;
  featured: boolean;
  createdAt: string;
}

export interface Category {
  id: string;
  slug: string;
  name: LocalizedText;
  ageLabel: LocalizedText;
  description: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  isPlaceholderImage?: boolean;
  featured: boolean;
}

export interface CustomerReview {
  id: string;
  author: LocalizedText;
  location: LocalizedText;
  childAge: LocalizedText;
  rating: number;
  quote: LocalizedText;
  productPurchased: LocalizedText;
}

export interface SizeChartRow {
  size: string;
  age: string;
  heightCm: string;
  chestCm: string;
  waistCm: string;
}

export interface SizeGuideGroup {
  id: AgeBracket;
  label: string;
  subtitle: string;
  rows: SizeChartRow[];
}

export interface CartItem {
  productId: string;
  slug: string;
  name: LocalizedText;
  image: string;
  price: number;
  size: string;
  color: string;
  quantity: number;
}
