import type { MetadataRoute } from "next";
import { products, siteConfig } from "@/lib/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = `https://${siteConfig.brand.domain}`;
  const staticRoutes = [
    "",
    "/shop",
    "/shop/new-arrivals",
    "/shop/baby",
    "/shop/boys",
    "/shop/girls",
    "/shop/clothing",
    "/shop/accessories",
    "/shop/sale",
    "/about",
    "/size-guide",
    "/contact",
    "/blog",
    "/policies/return-exchange",
    "/policies/delivery",
    "/policies/privacy",
    "/policies/terms",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route.startsWith("/shop") ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/shop") ? 0.9 : 0.7,
  }));

  const productEntries: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${baseUrl}/product/${product.slug}`,
    lastModified: new Date(product.createdAt),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticEntries, ...productEntries];
}
