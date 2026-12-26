import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductsForRouteCategory } from "@/lib/data";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";

const CATEGORY_META: Record<
  string,
  { eyebrow: string; title: string; subtitle: string }
> = {
  "new-arrivals": {
    eyebrow: "Just Landed",
    title: "New Arrivals",
    subtitle:
      "Our newest seasonal silhouettes, fresh cotton sets, and limited Eid & everyday launches directly from our atelier.",
  },
  baby: {
    eyebrow: "Ages 0 – 2 Years",
    title: "Baby & Newborn",
    subtitle:
      "Ultra-soft organic cotton rompers, muslin gauze sets, and nickel-free snap essentials verified needle-safe for delicate skin.",
  },
  boys: {
    eyebrow: "Ages 2 – 14 Years",
    title: "Boys' Collection",
    subtitle:
      "Play-ready combed cotton graphic tees, yarn-dyed plaid shirts, stretch twill chinos, outerwear, and festive panjabis.",
  },
  girls: {
    eyebrow: "Ages 2 – 14 Years",
    title: "Girls' Collection",
    subtitle:
      "Breathable floral cotton frocks, embroidered denim overalls, classic tartan pleated dresses, and cozy pastel knits.",
  },
  clothing: {
    eyebrow: "Everyday & Festive Apparel",
    title: "All Clothing",
    subtitle:
      "60% knit and 40% woven kidswear mastery — soft 100% cotton essentials built for Bangladesh's seasons.",
  },
  accessories: {
    eyebrow: "Finishing Touches",
    title: "Kids Accessories",
    subtitle:
      "Organic cotton sun hats, mini canvas backpacks, ribbed crew socks, muslin swaddles, and linen hair bows.",
  },
  sale: {
    eyebrow: "Seasonal Offers",
    title: "Special Offers & Sale",
    subtitle:
      "Export-quality styles at special direct-from-factory savings — same strict needle-safety and cotton softness.",
  },
};

export function generateStaticParams() {
  return Object.keys(CATEGORY_META).map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const meta = CATEGORY_META[category];
  if (!meta) return { title: "Collection" };
  return {
    title: meta.title,
    description: meta.subtitle,
  };
}

export default async function CategoryShopPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const meta = CATEGORY_META[category];

  if (!meta) {
    notFound();
  }

  const initialProducts = getProductsForRouteCategory(category);

  return (
    <Suspense fallback={<div className="min-h-screen bg-ivory" />}>
      <ShopCatalogClient
        eyebrow={meta.eyebrow}
        title={meta.title}
        subtitle={meta.subtitle}
        initialProducts={initialProducts}
        activeRouteCategory={category}
      />
    </Suspense>
  );
}
