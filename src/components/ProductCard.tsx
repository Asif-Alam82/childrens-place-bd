"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Check } from "lucide-react";
import type { Product } from "@/types/store";
import { useCart } from "@/context/CartContext";
import { formatBDT } from "@/lib/format";

interface ProductCardProps {
  product: Product;
}

const BADGE_LABELS: Record<string, { label: string; className: string }> = {
  new: {
    label: "New",
    className: "bg-white/95 text-navy border border-linen",
  },
  festive: {
    label: "Eid Edit",
    className: "bg-[#FFF3D6] text-[#8F5B05]",
  },
  bestseller: {
    label: "Bestseller",
    className: "bg-[#E6F7F4] text-[#146B5E]",
  },
  sale: {
    label: "Sale",
    className: "bg-terracotta text-white",
  },
  winter: {
    label: "Winter",
    className: "bg-[#EBF4FC] text-[#245A8E]",
  },
};

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name ?? "Default"
  );
  const [selectedSize, setSelectedSize] = useState(
    product.sizes[0] ?? "4-5Y"
  );
  const [added, setAdded] = useState(false);

  const primaryImage = product.images[0];
  const activePrice = product.salePrice ?? product.price;
  const hasSale = product.salePrice !== null && product.salePrice < product.price;
  const savingsPct = hasSale
    ? Math.round(((product.price - activePrice) / product.price) * 100)
    : 0;
  const badgeMeta = product.badge ? BADGE_LABELS[product.badge] : null;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: primaryImage.src,
      price: activePrice,
      size: selectedSize,
      color: selectedColor,
      quantity: 1,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article className="group flex flex-col bg-white rounded-2xl border border-linen/80 overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-linen">
      {/* Product Portrait Canvas */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-oat">
        <Link href={`/product/${product.slug}`} className="relative block w-full h-full">
          <Image
            src={primaryImage.src}
            alt={primaryImage.alt}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Refined Minimal Editorial Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 pointer-events-none">
          {badgeMeta && (
            <span
              className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider shadow-2xs ${badgeMeta.className}`}
            >
              {badgeMeta.label}
            </span>
          )}
          {hasSale && savingsPct > 0 && (
            <span className="rounded-full bg-terracotta text-white px-2.5 py-0.5 text-[10.5px] font-bold tracking-wider shadow-2xs">
              -{savingsPct}%
            </span>
          )}
        </div>

        {/* Quick Size + Quick Add Tray (Zara / Next Kids pattern) */}
        <div className="absolute inset-x-2.5 bottom-2.5 rounded-xl bg-white/95 backdrop-blur-sm p-2.5 shadow-md border border-linen/70 transition-all duration-300 sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 sm:focus-within:opacity-100 sm:focus-within:translate-y-0">
          <div className="flex flex-wrap gap-1 mb-2" role="group" aria-label="Quick select size">
            {product.sizes.slice(0, 5).map((sz) => {
              const active = selectedSize === sz;
              return (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-navy text-white"
                      : "bg-oat text-navy/80 hover:bg-linen"
                  }`}
                >
                  {sz}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Add ${product.name.en} size ${selectedSize} to bag`}
            className={`w-full inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-bold transition-colors cursor-pointer ${
              added
                ? "bg-sage text-white"
                : "bg-navy text-white hover:bg-terracotta"
            }`}
          >
            {added ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Added ({selectedSize})</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Quick Add · {selectedSize}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Clean Editorial Product Details */}
      <div className="flex flex-1 flex-col p-4">
        {/* Swatches + Category Tag */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-1.5" aria-label="Available colors">
            {product.colors.map((c) => {
              const isSelected = selectedColor === c.name;
              return (
                <button
                  key={c.name}
                  type="button"
                  title={c.name}
                  onClick={() => setSelectedColor(c.name)}
                  aria-label={`Select color ${c.name}`}
                  aria-pressed={isSelected}
                  className={`w-3.5 h-3.5 rounded-full border transition-transform cursor-pointer ${
                    isSelected
                      ? "ring-2 ring-offset-1 ring-navy scale-110 border-white"
                      : "border-navy/25 hover:scale-110"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              );
            })}
          </div>
          <span className="text-[11px] font-medium text-navy/55">
            {product.sizes[0]} – {product.sizes[product.sizes.length - 1]}
          </span>
        </div>

        <Link
          href={`/product/${product.slug}`}
          className="group-hover:text-terracotta transition-colors"
        >
          <h3 className="font-serif text-[15px] sm:text-base font-medium leading-snug text-navy line-clamp-2">
            {product.name.en}
          </h3>
        </Link>

        <p className="mt-1 text-xs text-navy/60 line-clamp-1 flex-1">
          {product.shortDescription.en}
        </p>

        {/* Price Row */}
        <div className="mt-3 pt-2.5 border-t border-linen/60 flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className={`text-[15px] font-bold ${hasSale ? "text-terracotta" : "text-navy"}`}>
              {formatBDT(activePrice, "en")}
            </span>
            {hasSale && (
              <span className="text-xs text-navy/40 line-through">
                {formatBDT(product.price, "en")}
              </span>
            )}
          </div>
          <span className="text-[11px] font-medium text-navy/50">
            {product.gender}
          </span>
        </div>
      </div>
    </article>
  );
}
