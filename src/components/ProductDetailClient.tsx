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
} from "lucide-react";
import type { Product } from "@/types/store";
import { siteConfig, sizeGuideGroups } from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/format";
import { ProductCard } from "@/components/ProductCard";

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
  const [sizeModalOpen, setSizeModalOpen] = useState(false);
  const [activeSizeTab, setActiveSizeTab] = useState(
    product.ageGroups[0] ?? "2-5Y"
  );

  const activeImage = product.images[activeImageIdx] ?? product.images[0];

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
    `• Size Grading: ${product.sizes.join(", ")}`,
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
      <div className="bg-white border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-navy/60">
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

      {/* Style Specification Sheet */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT: Zoomable Garment Gallery */}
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
              className="relative aspect-[3/4] w-full rounded-3xl overflow-hidden bg-oat border border-linen cursor-zoom-in shadow-sm select-none"
            >
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                style={{
                  transformOrigin: zoomOrigin,
                  transform: isZoomed ? "scale(1.85)" : "scale(1)",
                }}
                className="object-cover transition-transform duration-200 ease-out"
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-xs px-3 py-1.5 text-[11px] font-semibold text-navy shadow-xs pointer-events-none">
                <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isZoomed ? "Click to reset" : "Hover or tap to inspect"}</span>
              </span>
            </div>

            {product.images.length > 1 && (
              <div className="flex items-center gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={img.src + idx}
                    type="button"
                    onClick={() => {
                      setActiveImageIdx(idx);
                      setIsZoomed(false);
                    }}
                    aria-label={`View photo ${idx + 1}`}
                    aria-current={idx === activeImageIdx}
                    className={`relative w-20 aspect-[3/4] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      idx === activeImageIdx
                        ? "border-navy shadow-sm"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: B2B Garment Tech & Manufacturing Specs (ZERO Pricing) */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                <span className="rounded-full bg-oat px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-terracotta">
                  Style Ref: {product.sku}
                </span>
                <span className="rounded-full bg-[#E6F7F4] text-[#146B5E] px-3 py-1 text-xs font-bold">
                  OEM / ODM Private Label Ready
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-medium text-navy leading-tight">
                {product.name.en}
              </h1>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-navy/80">
                {product.description.en}
              </p>
            </div>

            {/* Reference Colorways */}
            <div className="pt-4 border-t border-linen">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-navy mb-3">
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
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? "border-navy bg-oat text-navy shadow-2xs"
                          : "border-linen bg-white text-navy/75 hover:border-navy/40"
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-navy/20"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span>{c.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Available Size Grading */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-navy">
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
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <span
                    key={sz}
                    className="rounded-xl border border-linen bg-white px-3.5 py-2 text-xs font-bold text-navy"
                  >
                    {sz}
                  </span>
                ))}
              </div>
            </div>

            {/* Technical Specifications Card */}
            <div className="rounded-2xl bg-white border border-linen p-5 sm:p-6 space-y-4">
              <div>
                <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-navy">
                  Fabric &amp; Construction
                </h2>
                <p className="mt-1 text-sm text-navy/80 leading-relaxed">
                  {product.fabric.en}
                </p>
              </div>
              <div className="pt-3 border-t border-linen/70">
                <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-navy">
                  Wash &amp; Garment Care Standard
                </h2>
                <p className="mt-1 text-sm text-navy/80 leading-relaxed">
                  {product.care.en}
                </p>
              </div>
              <div className="pt-3 border-t border-linen/70 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                  <span>100% metal-checked &amp; needle-safe</span>
                </div>
                <div className="flex items-start gap-2">
                  <Scissors className="w-4 h-4 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
                  <span>In-house embroidery, print &amp; AOP</span>
                </div>
                <div className="flex items-start gap-2">
                  <Layers className="w-4 h-4 text-sky shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Custom buyer tech-packs &amp; labels</span>
                </div>
              </div>
            </div>

            {/* B2B Inquiry CTAs (No Cart / No Price) */}
            <div className="space-y-3 pt-1">
              <Link
                href={`/contact?style=${encodeURIComponent(product.sku)}`}
                id="pdp-request-quote"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-navy py-3.5 px-6 text-sm font-bold text-white hover:bg-terracotta transition-colors shadow-sm"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Request Sample / FOB Quote</span>
              </Link>

              <a
                id="pdp-whatsapp-inquiry"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#25D366] bg-[#EFFCF3] py-3.5 px-6 text-sm font-bold text-[#127A39] hover:bg-[#25D366] hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Inquire on WhatsApp Export Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Related Styles */}
      <section className="py-16 bg-white border-t border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta mb-1.5">
                More Export Samples
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy">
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
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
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
            className="fixed inset-0 bg-navy-deep/50 backdrop-blur-xs"
            onClick={() => setSizeModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-2xl rounded-3xl bg-white border border-linen p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-linen">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">
                  Standard Export Grading
                </p>
                <h2 className="font-serif text-2xl font-medium text-navy mt-1">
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
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    activeSizeTab === group.id
                      ? "bg-navy text-white"
                      : "bg-ivory border border-linen text-navy/75 hover:bg-oat"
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

            <p className="mt-4 text-xs text-navy/65">
              Custom USA, EU, UK, and Japan buyer measurement specs are graded
              accurately by our technical product development team.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
