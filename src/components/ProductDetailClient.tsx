"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  ShoppingBag,
  MessageCircle,
  Ruler,
  ShieldCheck,
  Truck,
  RefreshCw,
  Check,
  Minus,
  Plus,
  ZoomIn,
  X,
} from "lucide-react";
import type { Product } from "@/types/store";
import { useCart } from "@/context/CartContext";
import { siteConfig, sizeGuideGroups } from "@/lib/data";
import { buildWhatsAppUrl, formatBDT } from "@/lib/format";
import { ProductCard } from "@/components/ProductCard";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const { addItem } = useCart();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState("50% 50%");

  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name ?? "Default"
  );
  const [selectedSize, setSelectedSize] = useState(
    product.sizes[0] ?? "4-5Y"
  );
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [sizeModalOpen, setSizeModalOpen] = useState(false);
  const [activeSizeTab, setActiveSizeTab] = useState(
    product.ageGroups[0] ?? "2-5Y"
  );

  const activeImage = product.images[activeImageIdx] ?? product.images[0];
  const activePrice = product.salePrice ?? product.price;
  const hasSale = product.salePrice !== null && product.salePrice < product.price;
  const savingsPct = hasSale
    ? Math.round(((product.price - activePrice) / product.price) * 100)
    : 0;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
  };

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0].src,
      price: activePrice,
      size: selectedSize,
      color: selectedColor,
      quantity,
    });
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 2600);
  };

  const whatsappMessage = [
    `Hello Children Place Ltd., I would like to order:`,
    `• Product: ${product.name.en} (SKU: ${product.sku})`,
    `• Color: ${selectedColor}`,
    `• Size: ${selectedSize}`,
    `• Quantity: ${quantity}`,
    `• Total: ${formatBDT(activePrice * quantity, "en")}`,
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
            <Link href="/shop" className="hover:text-navy transition-colors">
              Shop
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <Link
              href={`/shop/${product.category}`}
              className="capitalize hover:text-navy transition-colors"
            >
              {product.category}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-navy font-semibold truncate max-w-[220px] sm:max-w-none">
              {product.name.en}
            </span>
          </nav>
        </div>
      </div>

      {/* Main Product Detail Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT: Image Gallery with Interactive Zoom */}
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
              aria-label={isZoomed ? "Zoom out product photo" : "Zoom in product photo"}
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
                <span>{isZoomed ? "Click to reset" : "Hover or tap to zoom"}</span>
              </span>
            </div>

            {/* Thumbnail Strip */}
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
                    aria-label={`View product photo ${idx + 1}`}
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

          {/* RIGHT: Editorial Details, Selectors & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">
                  {product.gender} · {product.sku}
                </span>
                <span className="text-navy/25">|</span>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-semibold ${
                    product.inStock ? "text-sage" : "text-terracotta"
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      product.inStock ? "bg-sage" : "bg-terracotta"
                    }`}
                  />
                  {product.inStock
                    ? `In Stock (${product.stockCount} available)`
                    : "Out of Stock"}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-medium text-navy leading-tight">
                {product.name.en}
              </h1>

              {/* Price Block */}
              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <span className="text-2xl sm:text-3xl font-bold text-navy">
                  {formatBDT(activePrice, "en")}
                </span>
                {hasSale && (
                  <>
                    <span className="text-lg text-navy/40 line-through">
                      {formatBDT(product.price, "en")}
                    </span>
                    <span className="rounded-full bg-[#FFF0ED] text-terracotta px-3 py-1 text-xs font-bold">
                      Save {savingsPct}%
                    </span>
                  </>
                )}
              </div>
              <p className="mt-1.5 text-xs text-navy/55">
                Inclusive of VAT • Free delivery on orders above{" "}
                {formatBDT(siteConfig.shipping.freeThreshold, "en")}
              </p>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-navy/80">
              {product.description.en}
            </p>

            {/* Color Selector */}
            <div className="pt-2 border-t border-linen">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-navy">
                  Color:{" "}
                  <span className="font-semibold normal-case tracking-normal text-navy/75">
                    {selectedColor}
                  </span>
                </span>
              </div>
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

            {/* Size Selector + Size Guide Modal Trigger */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-navy">
                  Select Size:{" "}
                  <span className="font-semibold text-terracotta">{selectedSize}</span>
                </span>
                <button
                  type="button"
                  id="open-size-guide-modal"
                  onClick={() => setSizeModalOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy underline underline-offset-4 hover:text-terracotta transition-colors cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Size Guide (Age &amp; cm)</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => {
                  const active = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      aria-pressed={active}
                      className={`min-w-[64px] rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        active
                          ? "bg-navy text-white border-navy shadow-xs"
                          : "bg-white text-navy border-linen hover:border-navy"
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Action Buttons */}
            <div className="pt-2 space-y-3">
              <div className="flex items-center gap-3">
                {/* Quantity Stepper */}
                <div className="inline-flex items-center rounded-full border border-linen bg-white p-1">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-9 h-9 rounded-full flex items-center justify-center text-navy hover:bg-oat transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-bold text-navy">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() =>
                      setQuantity((q) => Math.min(product.stockCount || 10, q + 1))
                    }
                    className="w-9 h-9 rounded-full flex items-center justify-center text-navy hover:bg-oat transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Cart Primary CTA */}
                <button
                  type="button"
                  id="pdp-add-to-cart"
                  disabled={!product.inStock}
                  onClick={handleAddToCart}
                  className={`flex-1 inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-6 text-sm font-bold shadow-sm transition-all cursor-pointer disabled:opacity-50 ${
                    addedFeedback
                      ? "bg-sage text-white"
                      : "bg-navy text-white hover:bg-terracotta"
                  }`}
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Added to Shopping Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                      <span>
                        Add to Bag · {formatBDT(activePrice * quantity, "en")}
                      </span>
                    </>
                  )}
                </button>
              </div>

              {/* Order on WhatsApp CTA */}
              <a
                id="pdp-whatsapp-order"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#25D366] bg-[#EFFCF3] py-3.5 px-6 text-sm font-bold text-[#127A39] hover:bg-[#25D366] hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Order Instantly on WhatsApp</span>
              </a>

              {addedFeedback && (
                <div className="flex items-center justify-between rounded-xl bg-[#E6F7F4] border border-[#BEE7E0] px-4 py-2.5 text-xs font-semibold text-[#146B5E]">
                  <span>
                    {quantity} × {product.name.en} ({selectedSize}) added.
                  </span>
                  <Link href="/cart" className="underline font-bold">
                    View Bag →
                  </Link>
                </div>
              )}
            </div>

            {/* Fabric, Care & Quality Details */}
            <div className="pt-4 border-t border-linen space-y-4">
              <div className="rounded-2xl bg-white border border-linen p-5 space-y-3.5">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-navy">
                    Fabric &amp; Craftsmanship
                  </h2>
                  <p className="mt-1 text-sm text-navy/80 leading-relaxed">
                    {product.fabric.en}
                  </p>
                </div>
                <div className="pt-3 border-t border-linen/70">
                  <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-navy">
                    Care Instructions
                  </h2>
                  <p className="mt-1 text-sm text-navy/80 leading-relaxed">
                    {product.care.en}
                  </p>
                </div>
              </div>

              {/* Mini Trust Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="flex items-start gap-2.5 rounded-xl bg-white border border-linen p-3.5">
                  <ShieldCheck className="w-4 h-4 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-navy">Metal-Checked Safe</p>
                    <p className="text-navy/65 mt-0.5">Needle-safe &amp; AZO-free dyes</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl bg-white border border-linen p-3.5">
                  <Truck className="w-4 h-4 text-sky shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-navy">BD Nationwide Delivery</p>
                    <p className="text-navy/65 mt-0.5">
                      Dhaka ৳{siteConfig.shipping.dhaka} · Outside ৳
                      {siteConfig.shipping.outsideDhaka}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl bg-white border border-linen p-3.5">
                  <RefreshCw className="w-4 h-4 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-navy">7-Day Easy Exchange</p>
                    <p className="text-navy/65 mt-0.5">Simple size swap support</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-16 bg-white border-t border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta mb-1.5">
                Complete the Wardrobe
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy">
                You May Also Like
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs sm:text-sm font-semibold text-navy hover:text-terracotta transition-colors"
            >
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Size Guide Modal (Age & Height in cm) */}
      {sizeModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Children Place Ltd Size Guide"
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
                  Fit &amp; Measurements
                </p>
                <h2 className="font-serif text-2xl font-medium text-navy mt-1">
                  Kids Size Guide (Age &amp; Height in cm)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSizeModalOpen(false)}
                aria-label="Close size guide"
                className="p-2 rounded-full hover:bg-oat text-navy cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Age Group Tabs */}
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

            <p className="text-xs text-navy/70 mb-4">{activeSizeChart.subtitle}</p>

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
              Tip: If your child is between sizes or growing quickly, we recommend
              choosing one size up for a relaxed, comfortable cotton fit.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
