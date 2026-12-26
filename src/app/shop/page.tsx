import React, { Suspense } from "react";
import type { Metadata } from "next";
import { products } from "@/lib/data";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";

export const metadata: Metadata = {
  title: "Shop All Kidswear (Ages 0–14)",
  description:
    "Browse Children Place Ltd.'s complete collection of 100% combed cotton baby, boys', girls', festive, and accessories styles in Bangladesh.",
};

export default function ShopAllPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-ivory" />}>
      <ShopCatalogClient
        eyebrow="Complete Collection"
        title="Shop All Kidswear"
        subtitle="Export-grade 100% combed cotton clothing and accessories crafted in Bangladesh for ages 0 to 14."
        initialProducts={products}
        activeRouteCategory="all"
      />
    </Suspense>
  );
}
