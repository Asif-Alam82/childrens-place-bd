"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Minus,
  Plus,
  Trash2,
  ArrowRight,
  ShoppingBag,
  Truck,
  MessageCircle,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { siteConfig } from "@/lib/data";
import { buildWhatsAppUrl, formatBDT } from "@/lib/format";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();
  const [zone, setZone] = useState<"dhaka" | "outside">("dhaka");

  const qualifiesFree = subtotal >= siteConfig.shipping.freeThreshold;
  const shippingFee =
    items.length === 0
      ? 0
      : qualifiesFree
        ? 0
        : zone === "dhaka"
          ? siteConfig.shipping.dhaka
          : siteConfig.shipping.outsideDhaka;
  const grandTotal = subtotal + shippingFee;
  const remainingForFree = Math.max(0, siteConfig.shipping.freeThreshold - subtotal);

  const whatsappSummary = [
    "Hello Children Place Ltd., I would like to place an order from my shopping bag:",
    ...items.map(
      (i) =>
        `• ${i.name.en} (${i.size}, ${i.color}) × ${i.quantity} — ${formatBDT(
          i.price * i.quantity,
          "en"
        )}`
    ),
    `Delivery Zone: ${zone === "dhaka" ? "Inside Dhaka" : "Outside Dhaka"}`,
    `Total: ${formatBDT(grandTotal, "en")}`,
  ].join("\n");

  return (
    <div className="bg-ivory min-h-screen py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta mb-1.5">
            Your Selection
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-navy">
            Shopping Bag
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="rounded-3xl bg-white border border-linen p-12 text-center max-w-xl mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-oat mx-auto flex items-center justify-center mb-4">
              <ShoppingBag className="w-6 h-6 text-navy/60" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-2xl font-medium text-navy">
              Your shopping bag is empty
            </h2>
            <p className="mt-2 text-sm text-navy/65">
              Discover soft 100% combed cotton kidswear crafted for ages 0 to 14.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-bold text-white hover:bg-terracotta transition-colors"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-4">
              {/* Free Delivery Progress Notice */}
              <div className="rounded-2xl bg-[#E6F7F4] border border-[#BEE7E0] px-5 py-3.5 flex items-center gap-3 text-xs sm:text-sm font-semibold text-[#146B5E]">
                <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {qualifiesFree
                    ? "You unlocked FREE nationwide delivery across Bangladesh!"
                    : `Add ${formatBDT(remainingForFree, "en")} more to unlock FREE delivery across Bangladesh.`}
                </span>
              </div>

              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.size}-${item.color}`}
                  className="flex gap-4 sm:gap-5 rounded-2xl bg-white border border-linen p-4 sm:p-5"
                >
                  <Link
                    href={`/product/${item.slug}`}
                    className="relative w-24 sm:w-28 aspect-[3/4] rounded-xl overflow-hidden bg-oat shrink-0"
                  >
                    <Image
                      src={item.image}
                      alt={item.name.en}
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${item.slug}`}
                          className="font-serif text-base sm:text-lg font-medium text-navy hover:text-terracotta transition-colors"
                        >
                          {item.name.en}
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            removeItem(item.productId, item.size, item.color)
                          }
                          aria-label={`Remove ${item.name.en}`}
                          className="p-1.5 rounded-lg text-navy/45 hover:text-terracotta hover:bg-oat transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="mt-1 text-xs text-navy/65">
                        Size: <span className="font-semibold text-navy">{item.size}</span>{" "}
                        · Color:{" "}
                        <span className="font-semibold text-navy">{item.color}</span>
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center rounded-full border border-linen bg-ivory p-0.5">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.size,
                              item.color,
                              item.quantity - 1
                            )
                          }
                          className="w-8 h-8 rounded-full flex items-center justify-center text-navy hover:bg-white cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-9 text-center text-xs font-bold text-navy">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.size,
                              item.color,
                              item.quantity + 1
                            )
                          }
                          className="w-8 h-8 rounded-full flex items-center justify-center text-navy hover:bg-white cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-base font-bold text-navy">
                        {formatBDT(item.price * item.quantity, "en")}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary Sidebar */}
            <aside className="lg:col-span-4 rounded-3xl bg-white border border-linen p-6 sm:p-7 space-y-5 sticky top-28">
              <h2 className="font-serif text-xl font-medium text-navy">
                Order Summary
              </h2>

              {/* Zone Estimator */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-navy/65 mb-2">
                  Delivery Zone
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setZone("dhaka")}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer ${
                      zone === "dhaka"
                        ? "bg-navy text-white border-navy"
                        : "bg-ivory text-navy border-linen"
                    }`}
                  >
                    Inside Dhaka (৳{siteConfig.shipping.dhaka})
                  </button>
                  <button
                    type="button"
                    onClick={() => setZone("outside")}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer ${
                      zone === "outside"
                        ? "bg-navy text-white border-navy"
                        : "bg-ivory text-navy border-linen"
                    }`}
                  >
                    Outside Dhaka (৳{siteConfig.shipping.outsideDhaka})
                  </button>
                </div>
              </div>

              <dl className="space-y-2.5 pt-3 border-t border-linen text-sm">
                <div className="flex justify-between">
                  <dt className="text-navy/70">Subtotal</dt>
                  <dd className="font-semibold text-navy">
                    {formatBDT(subtotal, "en")}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-navy/70">Delivery</dt>
                  <dd className="font-semibold text-sage">
                    {shippingFee === 0 ? "FREE" : formatBDT(shippingFee, "en")}
                  </dd>
                </div>
                <div className="flex justify-between pt-3 border-t border-linen text-base font-bold text-navy">
                  <dt>Estimated Total</dt>
                  <dd>{formatBDT(grandTotal, "en")}</dd>
                </div>
              </dl>

              <div className="space-y-2.5 pt-2">
                <Link
                  href="/checkout"
                  id="cart-proceed-checkout"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-navy py-3.5 px-6 text-sm font-bold text-white hover:bg-terracotta transition-colors"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    siteConfig.brand.contact.whatsappNumber,
                    whatsappSummary
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#25D366] bg-[#EFFCF3] py-3 px-6 text-xs font-bold text-[#127A39] hover:bg-[#25D366] hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Order Bag on WhatsApp</span>
                </a>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
