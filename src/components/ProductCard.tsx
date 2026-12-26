"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/types/store";

interface ProductCardProps {
  product: Product;
}

const PROGRAMME_TAG: Record<string, { label: string; className: string }> = {
  baby: {
    label: "Baby Programme",
    className: "bg-[#E6F7F4] text-[#146B5E]",
  },
  boys: {
    label: "Boys' Programme",
    className: "bg-[#EDF5FD] text-[#1F5C99]",
  },
  girls: {
    label: "Girls' Programme",
    className: "bg-[#FDF0F3] text-[#B83B5E]",
  },
  accessories: {
    label: "Sets & Accessories",
    className: "bg-[#FFF5E6] text-[#9E6208]",
  },
};

export function ProductCard({ product }: ProductCardProps) {
  const primaryImage = product.images[0];
  const tag = PROGRAMME_TAG[product.category] ?? PROGRAMME_TAG.boys;

  return (
    <article className="group flex flex-col bg-white rounded-2xl border border-linen/90 overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
      {/* Garment Portrait */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-oat">
        <Link
          href={`/product/${product.slug}`}
          className="relative block w-full h-full"
        >
          <Image
            src={primaryImage.src}
            alt={primaryImage.alt}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Category Programme Pill */}
        <span
          className={`absolute top-3 left-3 rounded-full px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider shadow-2xs pointer-events-none ${tag.className}`}
        >
          {tag.label}
        </span>

        {/* Hover Style Spec CTA */}
        <Link
          href={`/product/${product.slug}`}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-3.5 py-2 text-xs font-bold text-navy shadow-md transition-all group-hover:bg-navy group-hover:text-white"
        >
          <span>Style Spec</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* B2B Garment Specification Summary (Zero Retail Pricing) */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-terracotta">
            {product.sku}
          </span>
          <div className="flex items-center gap-1.5" aria-label="Sample colorways">
            {product.colors.map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="w-3.5 h-3.5 rounded-full border border-navy/25"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>

        <Link
          href={`/product/${product.slug}`}
          className="group-hover:text-terracotta transition-colors"
        >
          <h3 className="font-serif text-[15px] sm:text-base font-medium leading-snug text-navy line-clamp-2">
            {product.name.en}
          </h3>
        </Link>

        <p className="mt-1.5 text-xs text-navy/65 line-clamp-2 flex-1">
          {product.fabric.en}
        </p>

        {/* Size Range & Export Spec Footer */}
        <div className="mt-3 pt-2.5 border-t border-linen/70 flex items-center justify-between gap-2 text-[11px]">
          <span className="font-semibold text-navy/75 bg-oat px-2.5 py-0.5 rounded-full">
            Sizes: {product.sizes[0]} – {product.sizes[product.sizes.length - 1]}
          </span>
          <span className="font-semibold text-sage">OEM / ODM</span>
        </div>
      </div>
    </article>
  );
}
