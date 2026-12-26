"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  MessageCircle,
  Ruler,
  ShieldCheck,
  Scissors,
  Layers,
  ZoomIn,
  X,
  Mail,
  Check,
} from "lucide-react";
import type { Product } from "@/types/store";
import { siteConfig, sizeGuideGroups } from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/format";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState("50% 50%");
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name ?? "Custom Buyer Colorway"
  );
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "");
  const [sizeModalOpen, setSizeModalOpen] = useState(false);
  const [activeSizeTab, setActiveSizeTab] = useState(
    product.ageGroups[0] ?? "2-5Y"
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
  };

  const whatsappMessage = [
    `Hello Children Place Ltd. Export Desk,`,
    `I would like to request sample details / FOB quote for:`,
    `• Style: ${product.name.en} (Ref: ${product.sku})`,
    `• Reference Colorway: ${selectedColor}`,
    `• Size Grading: ${product.sizes.join(", ")}${
      selectedSize ? ` (Sample Size: ${selectedSize})` : ""
    }`,
  ].join("\n");

  const whatsappHref = buildWhatsAppUrl(
    siteConfig.brand.contact.whatsappNumber,
    whatsappMessage
  );

  const activeSizeChart =
    sizeGuideGroups.find((g) => g.id === activeSizeTab) ?? sizeGuideGroups[0];

  return (
    <div className="bg-ivory min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-linen/80">
        <div className="container-premium py-4">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-navy/65"
          >
            <Link href="/" className="hover:text-navy transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <Link href="/products" className="hover:text-navy transition-colors">
              Products
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-navy font-semibold">{product.name.en}</span>
          </nav>
        </div>
      </div>

      {/* Style Specification Sheet — Premium Gallery + Sticky Desktop Info Panel */}
      <section className="container-premium section-space">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT: Framed Gallery with Smooth Crossfade Swap & Clean Thumbnails */}
          <div className="lg:col-span-6 space-y-4">
            <div
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
              onClick={() => setIsZoomed((z) => !z)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setIsZoomed((z) => !z);
                }
              }}
              aria-label={isZoomed ? "Zoom out garment photo" : "Zoom in garment photo"}
              className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-white p-2 border border-linen shadow-[0_12px_36px_-18px_rgba(22,43,70,0.18)] cursor-zoom-in select-none"
            >
              <div className="relative w-full h-full rounded-xl overflow-hidden bg-oat">
                {product.images.map((img, idx) => (
                  <Image
                    key={img.src + idx}
                    src={img.src}
                    alt={img.alt}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    style={
                      idx === activeImageIdx
                        ? {
                            transformOrigin: zoomOrigin,
                            transform: isZoomed ? "scale(1.85)" : "scale(1)",
                          }
                        : undefined
                    }
                    className={`object-cover transition-all duration-300 ease-out ${
                      idx === activeImageIdx
                        ? "opacity-100"
                        : "opacity-0 pointer-events-none"
                    }`}
                  />
                ))}
                <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-xs border border-linen/80 px-3.5 py-1.5 text-[11px] font-semibold text-navy shadow-xs pointer-events-none">
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isZoomed ? "Click to reset" : "Hover or tap to inspect"}</span>
                </span>
              </div>
            </div>

            {product.images.length > 1 && (
              <div className="flex items-center gap-3 pt-1">
                {product.images.map((img, idx) => {
                  const isActive = idx === activeImageIdx;
                  return (
                    <button
                      key={img.src + idx}
                      type="button"
                      onClick={() => {
                        setActiveImageIdx(idx);
                        setIsZoomed(false);
                      }}
                      aria-label={`View photo ${idx + 1}`}
                      aria-current={isActive ? "true" : undefined}
                      className={`relative w-20 sm:w-22 aspect-[3/4] rounded-xl overflow-hidden bg-oat transition-all cursor-pointer ${
                        isActive
                          ? "ring-2 ring-navy ring-offset-2 ring-offset-ivory shadow-sm opacity-100"
                          : "border border-linen opacity-65 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        loading="lazy"
                        sizes="88px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT: Sticky Desktop Info Panel */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="rounded-full bg-white border border-linen px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-terracotta">
                  Style Ref: {product.sku}
                </span>
                <span className="rounded-full bg-sage-soft text-[#116457] px-3.5 py-1 text-xs font-bold">
                  OEM / ODM Private Label Ready
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-navy leading-[1.12] tracking-[-0.02em]">
                {product.name.en}
              </h1>

              <p className="mt-4 text-base sm:text-[17px] leading-[1.68] text-navy/80">
                {product.description.en}
              </p>
            </div>

            {/* Colorway Selector with Clear Selected / Unselected States */}
            <div className="pt-5 border-t border-linen">
              <p className="eyebrow-label text-navy mb-3">
                Reference Colorways:{" "}
                <span className="font-semibold normal-case tracking-normal text-navy/75">
                  {selectedColor} (Custom Pantone / Yarn-Dye Available)
                </span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((c) => {
                  const active = selectedColor === c.name;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? "border-navy bg-navy text-white shadow-xs"
                          : "border-linen bg-white text-navy/80 hover:border-navy/45 hover:bg-oat/50"
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded-full border shrink-0 flex items-center justify-center ${
                          active ? "border-white/80" : "border-navy/25"
                        }`}
                        style={{ backgroundColor: c.hex }}
                      >
                        {active && (
                          <Check className="w-2.5 h-2.5 text-white drop-shadow-xs" aria-hidden="true" />
                        )}
                      </span>
                      <span>{c.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector with Crisp Selected / Unselected States */}
            <div>
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="eyebrow-label text-navy">
                  Standard Export Size Grading
                </span>
                <button
                  type="button"
                  id="open-size-guide-modal"
                  onClick={() => setSizeModalOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta underline underline-offset-4 hover:text-navy transition-colors cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Measurement Chart (cm)</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Select reference sample size">
                {product.sizes.map((sz) => {
                  const active = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      aria-pressed={active}
                      className={`min-w-[68px] rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-all cursor-pointer ${
                        active
                          ? "border-navy bg-navy text-white shadow-xs"
                          : "border-linen bg-white text-navy/85 hover:border-navy/45 hover:bg-oat/50"
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Technical Specifications Card */}
            <div className="rounded-2xl bg-white border border-linen p-5 sm:p-6 space-y-4 shadow-2xs">
              <div>
                <h2 className="eyebrow-label text-navy">
                  Fabric &amp; Construction
                </h2>
                <p className="mt-1.5 text-sm sm:text-[15px] text-navy/80 leading-relaxed">
                  {product.fabric.en}
                </p>
              </div>
              <div className="pt-3.5 border-t border-linen/70">
                <h2 className="eyebrow-label text-navy">
                  Wash &amp; Garment Care Standard
                </h2>
                <p className="mt-1.5 text-sm sm:text-[15px] text-navy/80 leading-relaxed">
                  {product.care.en}
                </p>
              </div>
              <div className="pt-3.5 border-t border-linen/70 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-medium text-navy/85">
                <div className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                  <span>100% metal-checked &amp; needle-safe</span>
                </div>
                <div className="flex items-start gap-2">
                  <Scissors className="w-4 h-4 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                  <span>In-house embroidery, print &amp; AOP</span>
                </div>
                <div className="flex items-start gap-2">
                  <Layers className="w-4 h-4 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Custom buyer tech-packs &amp; labels</span>
                </div>
              </div>
            </div>

            {/* B2B Inquiry CTAs */}
            <div className="space-y-3 pt-1">
              <Link
                href={`/contact?style=${encodeURIComponent(product.sku)}`}
                id="pdp-request-quote"
                className="btn-primary w-full"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Request Sample / FOB Quote</span>
              </Link>

              <a
                id="pdp-whatsapp-inquiry"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#1E9E52]/40 bg-[#F2FBF5] py-3.5 px-6 text-sm font-semibold text-[#116E37] hover:bg-[#1E9E52] hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Inquire on WhatsApp Export Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Related Styles */}
      <section className="section-space bg-white border-t border-linen/80">
        <div className="container-premium">
          <Reveal>
            <div className="flex items-end justify-between gap-4 mb-10">
              <div>
                <p className="eyebrow-label text-terracotta mb-2">
                  More Export Samples
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy tracking-tight">
                  Related Styles in Our Portfolio
                </h2>
              </div>
              <Link
                href="/products"
                className="text-xs sm:text-sm font-semibold text-navy hover:text-terracotta transition-colors"
              >
                View all styles →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Measurement & Size Grading Modal */}
      {sizeModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Export Size Grading Chart"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="fixed inset-0 bg-navy-deep/55 backdrop-blur-xs"
            onClick={() => setSizeModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-2xl rounded-2xl bg-white border border-linen p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-linen">
              <div>
                <p className="eyebrow-label text-terracotta">
                  Standard Export Grading
                </p>
                <h2 className="font-serif text-2xl font-semibold text-navy mt-1">
                  Kids Measurement Guide (Age &amp; cm)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSizeModalOpen(false)}
                aria-label="Close chart"
                className="p-2 rounded-full hover:bg-oat text-navy cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2 my-5">
              {sizeGuideGroups.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveSizeTab(group.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    activeSizeTab === group.id
                      ? "bg-navy text-white"
                      : "bg-ivory border border-linen text-navy/80 hover:bg-oat"
                  }`}
                >
                  {group.label}
                </button>
              ))}
            </div>

            <div className="overflow-x-auto rounded-2xl border border-linen">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-oat text-navy font-bold">
                  <tr>
                    <th className="px-4 py-3">Size</th>
                    <th className="px-4 py-3">Age</th>
                    <th className="px-4 py-3">Height (cm)</th>
                    <th className="px-4 py-3">Chest (cm)</th>
                    <th className="px-4 py-3">Waist (cm)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-linen bg-white">
                  {activeSizeChart.rows.map((row) => (
                    <tr key={row.size} className="hover:bg-ivory/70">
                      <td className="px-4 py-3 font-bold text-navy">{row.size}</td>
                      <td className="px-4 py-3 text-navy/80">{row.age}</td>
                      <td className="px-4 py-3 text-navy/80">{row.heightCm}</td>
                      <td className="px-4 py-3 text-navy/80">{row.chestCm}</td>
                      <td className="px-4 py-3 text-navy/80">{row.waistCm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-xs text-navy/70">
              Custom USA, EU, UK, and Japan buyer measurement specs are graded
              accurately by our technical product development team.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
