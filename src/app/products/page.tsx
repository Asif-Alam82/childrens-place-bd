import React, { Suspense } from "react";
import type { Metadata } from "next";
import { products } from "@/lib/data";
import { ProductsPortfolioClient } from "@/components/ProductsPortfolioClient";

export const metadata: Metadata = {
  title: "Products Portfolio — Knit & Woven Kidswear Programmes",
  description:
    "Explore Children Place Ltd.'s B2B export garment portfolio: baby sets, boys' & girls' knit and woven wear, winter outerwear, schoolwear, and custom private-label manufacturing.",
};

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-ivory" />}>
      <ProductsPortfolioClient products={products} />
    </Suspense>
  );
}
