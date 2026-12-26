"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/types/store";

interface ProductCardProps {
  product: Product;
}

const PROGRAMME_TAG: Record<string, string> = {
  baby: "Baby Programme",
  boys: "Boys' Programme",
  girls: "Girls' Programme",
  accessories: "Sets & Accessories",
};

export function ProductCard({ product }: ProductCardProps) {
  const primaryImage = product.images[0];
  const tagLabel = PROGRAMME_TAG[product.category] ?? "Boys' Programme";

  return (
    <article className="group card-elevated flex flex-col overflow-hidden">
      {/* Consistent 3:4 Portrait Canvas with Slow Hover Zoom */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-oat">
        <Link
          href={`/product/${product.slug}`}
          className="relative block w-full h-full focus-visible:outline-offset-[-3px]"
        >
          <Image
            src={primaryImage.src}
            alt={primaryImage.alt}
            fill
            loading="lazy"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Clean High-Contrast Programme Tag */}
        <span className="absolute top-3 left-3 rounded-full bg-white/95 backdrop-blur-xs border border-linen/80 px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-navy shadow-2xs pointer-events-none">
          {tagLabel}
        </span>

        {/* Refined Style Spec Pill */}
        <Link
          href={`/product/${product.slug}`}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-xs px-3.5 py-2 text-xs font-semibold text-navy shadow-sm transition-all duration-200 group-hover:bg-navy group-hover:text-white"
        >
          <span>Style Spec</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Consistently Aligned Metadata, 2-Line Clamped Title & Spec Footer */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-terracotta">
            {product.sku}
          </span>
          <div className="flex items-center gap-1.5" aria-label="Sample colorways">
            {product.colors.map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="w-3.5 h-3.5 rounded-full border border-navy/25 shadow-2xs"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>

        <Link
          href={`/product/${product.slug}`}
          className="group-hover:text-terracotta transition-colors"
        >
          <h3 className="font-serif text-base font-semibold leading-snug text-navy line-clamp-2 min-h-[2.75rem]">
            {product.name.en}
          </h3>
        </Link>

        <p className="mt-1.5 text-xs leading-relaxed text-navy/65 line-clamp-2 flex-1">
          {product.fabric.en}
        </p>

        <div className="mt-4 pt-3 border-t border-linen/80 flex items-center justify-between gap-2 text-[11px]">
          <span className="font-semibold text-navy/80 bg-ivory border border-linen px-2.5 py-1 rounded-full truncate">
            Sizes: {product.sizes[0]} – {product.sizes[product.sizes.length - 1]}
          </span>
          <span className="font-bold text-sage shrink-0">OEM / ODM</span>
        </div>
      </div>
    </article>
  );
}
