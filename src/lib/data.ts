import siteData from "../../data/site.json";
import categoriesData from "../../data/categories.json";
import productsData from "../../data/products.json";
import reviewsData from "../../data/reviews.json";
import sizeGuideData from "../../data/size-guide.json";
import type { Category, CustomerReview, Product, SizeGuideGroup } from "@/types/store";
import { assetPath } from "@/lib/format";

export const siteConfig = {
  ...siteData,
  hero: {
    ...siteData.hero,
    image: assetPath(siteData.hero.image),
  },
  eidSpotlight: {
    ...siteData.eidSpotlight,
    image: assetPath(siteData.eidSpotlight.image),
  },
  brandStoryTeaser: {
    ...siteData.brandStoryTeaser,
    image: assetPath(siteData.brandStoryTeaser.image),
  },
};

export const categories: Category[] = (categoriesData as Category[]).map((cat) => ({
  ...cat,
  image: assetPath(cat.image),
}));

export const products: Product[] = (productsData as Product[]).map((prod) => ({
  ...prod,
  images: prod.images.map((img) => ({
    ...img,
    src: assetPath(img.src),
  })),
}));

export const reviews = reviewsData as CustomerReview[];
export const sizeGuideGroups = sizeGuideData as SizeGuideGroup[];

export function getFeaturedProducts(limit = 8): Product[] {
  return products.filter((p) => p.featured).slice(0, limit);
}

export function getNewArrivals(limit = 8): Product[] {
  return [...products]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const aMatch = a.category === product.category ? 1 : 0;
      const bMatch = b.category === product.category ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, limit);
}

export function getProductsForRouteCategory(slug: string): Product[] {
  switch (slug) {
    case "new-arrivals":
      return products.filter((p) => p.collections.includes("new-arrivals"));
    case "baby":
    case "infants":
      return products.filter((p) => p.category === "baby");
    case "boys":
      return products.filter((p) => p.category === "boys" || p.gender === "Unisex");
    case "girls":
      return products.filter((p) => p.category === "girls" || p.gender === "Unisex");
    case "clothing":
      return products.filter((p) => p.productType === "clothing");
    case "accessories":
      return products.filter((p) => p.productType === "accessories");
    case "sale":
      return products.filter((p) => p.salePrice !== null);
    default:
      return products;
  }
}
