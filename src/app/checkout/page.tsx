"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  ShieldCheck,
  Truck,
  Banknote,
  Smartphone,
  CreditCard,
  ArrowLeft,
} from "lucide-react";
import bdLocations from "../../../data/bd-locations.json";
import { useCart } from "@/context/CartContext";
import { siteConfig } from "@/lib/data";
import { formatBDT, sanitizeInput } from "@/lib/format";

type PaymentMethod = "cod" | "bkash" | "nagad" | "card";

interface ConfirmedOrder {
  orderId: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  district: string;
  upazila: string;
  paymentMethod: PaymentMethod;
  subtotal: number;
  shippingFee: number;
  total: number;
  itemCount: number;
}

const BD_PHONE_REGEX = /^(\+?880|0)1[3-9]\d{8}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("+880 ");
  const [email, setEmail] = useState("");
  const [district, setDistrict] = useState("Dhaka");
  const [upazila, setUpazila] = useState("Uttara");
  const [streetAddress, setStreetAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<ConfirmedOrder | null>(null);

  const selectedDistrictObj = useMemo(
    () => bdLocations.find((d) => d.district === district) ?? bdLocations[0],
    [district]
  );

  const isDhaka = selectedDistrictObj.zone === "dhaka";
  const qualifiesFree = subtotal >= siteConfig.shipping.freeThreshold;
  const shippingFee =
    items.length === 0
      ? 0
      : qualifiesFree
        ? 0
        : isDhaka
          ? siteConfig.shipping.dhaka
          : siteConfig.shipping.outsideDhaka;
  const grandTotal = subtotal + shippingFee;

  const handleDistrictChange = (nextDistrict: string) => {
    setDistrict(nextDistrict);
    const found = bdLocations.find((d) => d.district === nextDistrict);
    if (found && found.upazilas.length > 0) {
      setUpazila(found.upazilas[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    const cleanName = sanitizeInput(fullName);
    const cleanPhone = phone.replace(/[\s-]/g, "");
    const cleanEmail = sanitizeInput(email);
    const cleanAddr = sanitizeInput(streetAddress);

    if (cleanName.length < 2) {
      nextErrors.fullName = "Please enter the recipient's full name.";
    }
    if (!BD_PHONE_REGEX.test(cleanPhone)) {
      nextErrors.phone =
        "Enter a valid Bangladesh mobile number (e.g., +88017XXXXXXXX or 017XXXXXXXX).";
    }
    if (cleanEmail && !EMAIL_REGEX.test(cleanEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (cleanAddr.length < 6) {
      nextErrors.streetAddress =
        "Please enter house, road, and area details for delivery.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const orderId = `CPL-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmed({
      orderId,
      customerName: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      address: cleanAddr,
      district,
      upazila,
      paymentMethod,
      subtotal,
      shippingFee,
      total: grandTotal,
      itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
    });
    clearCart();
  };

  if (confirmed) {
    const paymentLabels: Record<PaymentMethod, string> = {
      cod: "Cash on Delivery (COD)",
      bkash: "bKash Mobile Payment",
      nagad: "Nagad Mobile Payment",
      card: "Visa / Mastercard (Gateway Placeholder)",
    };

    return (
      <div className="bg-ivory min-h-screen py-14 sm:py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-white border border-linen p-8 sm:p-10 shadow-sm text-center">
            <div className="w-16 h-16 rounded-full bg-[#E6F7F4] text-sage mx-auto flex items-center justify-center mb-5">
              <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sage">
              Order Confirmed
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-medium text-navy mt-2">
              Thank you, {confirmed.customerName}!
            </h1>
            <p className="mt-3 text-sm text-navy/75">
              Your Children Place Ltd. order{" "}
              <span className="font-bold text-navy">{confirmed.orderId}</span>{" "}
              has been received. Our Dhaka fulfillment team will confirm via
              phone/SMS shortly.
            </p>

            <div className="mt-8 rounded-2xl bg-ivory border border-linen p-5 text-left text-sm space-y-2.5">
              <div className="flex justify-between">
                <span className="text-navy/65">Order Reference</span>
                <span className="font-bold text-navy">{confirmed.orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-navy/65">Delivery Address</span>
                <span className="font-semibold text-navy text-right max-w-[65%]">
                  {confirmed.address}, {confirmed.upazila}, {confirmed.district}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-navy/65">Contact Mobile</span>
                <span className="font-semibold text-navy">{confirmed.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-navy/65">Payment Method</span>
                <span className="font-semibold text-navy">
                  {paymentLabels[confirmed.paymentMethod]}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-linen font-bold text-base text-navy">
                <span>Total Payable ({confirmed.itemCount} items)</span>
                <span>{formatBDT(confirmed.total, "en")}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/shop"
                className="rounded-full bg-navy px-7 py-3 text-sm font-bold text-white hover:bg-terracotta transition-colors"
              >
                Continue Shopping
              </Link>
              <Link
                href="/"
                className="rounded-full border border-linen bg-ivory px-7 py-3 text-sm font-semibold text-navy hover:bg-oat transition-colors"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-ivory min-h-screen py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/cart"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy/70 hover:text-navy mb-5"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Shopping Bag</span>
        </Link>

        <h1 className="font-serif text-3xl sm:text-4xl font-medium text-navy mb-8">
          Bangladesh Delivery Checkout
        </h1>

        {items.length === 0 ? (
          <div className="rounded-3xl bg-white border border-linen p-10 text-center max-w-lg">
            <p className="text-sm text-navy/75">
              Your shopping bag is currently empty. Add styles before checking out.
            </p>
            <Link
              href="/shop"
              className="mt-5 inline-block rounded-full bg-navy px-6 py-3 text-sm font-bold text-white"
            >
              Browse Kidswear
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
          >
            {/* LEFT: Delivery Form & Payment */}
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-3xl bg-white border border-linen p-6 sm:p-8 space-y-5">
                <h2 className="font-serif text-xl font-medium text-navy">
                  1. Delivery Details (Bangladesh)
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="checkout-name" className="block text-xs font-bold text-navy mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g., Farhana Rahman"
                      className="w-full rounded-xl border border-linen bg-ivory px-4 py-3 text-sm text-navy"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-terracotta font-medium">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="checkout-phone" className="block text-xs font-bold text-navy mb-1.5">
                      Mobile Number (+880) *
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 17XX-XXXXXX"
                      className="w-full rounded-xl border border-linen bg-ivory px-4 py-3 text-sm text-navy"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-terracotta font-medium">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="checkout-email" className="block text-xs font-bold text-navy mb-1.5">
                    Email Address (Optional, for order receipt)
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-linen bg-ivory px-4 py-3 text-sm text-navy"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-terracotta font-medium">{errors.email}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="checkout-district" className="block text-xs font-bold text-navy mb-1.5">
                      District *
                    </label>
                    <select
                      id="checkout-district"
                      value={district}
                      onChange={(e) => handleDistrictChange(e.target.value)}
                      className="w-full rounded-xl border border-linen bg-ivory px-4 py-3 text-sm font-medium text-navy"
                    >
                      {bdLocations.map((loc) => (
                        <option key={loc.district} value={loc.district}>
                          {loc.district} ({loc.zone === "dhaka" ? "Dhaka Zone" : "Outside Dhaka"})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="checkout-upazila" className="block text-xs font-bold text-navy mb-1.5">
                      Upazila / Area *
                    </label>
                    <select
                      id="checkout-upazila"
                      value={upazila}
                      onChange={(e) => setUpazila(e.target.value)}
                      className="w-full rounded-xl border border-linen bg-ivory px-4 py-3 text-sm font-medium text-navy"
                    >
                      {selectedDistrictObj.upazilas.map((u) => (
                        <option key={u} value={u}>
                          {u}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="checkout-address" className="block text-xs font-bold text-navy mb-1.5">
                    Full Street Address (House, Road, Block/Sector) *
                  </label>
                  <textarea
                    id="checkout-address"
                    rows={2}
                    required
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    placeholder="House 14, Road 7, Sector 4..."
                    className="w-full rounded-xl border border-linen bg-ivory px-4 py-3 text-sm text-navy"
                  />
                  {errors.streetAddress && (
                    <p className="mt-1 text-xs text-terracotta font-medium">
                      {errors.streetAddress}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-notes" className="block text-xs font-bold text-navy mb-1.5">
                    Delivery Note (Optional)
                  </label>
                  <input
                    id="checkout-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., Call before arriving or gift wrap request"
                    className="w-full rounded-xl border border-linen bg-ivory px-4 py-3 text-sm text-navy"
                  />
                </div>
              </div>

              {/* Payment Method Selector */}
              <div className="rounded-3xl bg-white border border-linen p-6 sm:p-8 space-y-4">
                <h2 className="font-serif text-xl font-medium text-navy">
                  2. Payment Method
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    {
                      id: "cod" as PaymentMethod,
                      title: "Cash on Delivery",
                      desc: "Pay in cash upon delivery",
                      icon: Banknote,
                    },
                    {
                      id: "bkash" as PaymentMethod,
                      title: "bKash",
                      desc: "Merchant payment (instructions on confirm)",
                      icon: Smartphone,
                    },
                    {
                      id: "nagad" as PaymentMethod,
                      title: "Nagad",
                      desc: "Instant mobile wallet transfer",
                      icon: Smartphone,
                    },
                    {
                      id: "card" as PaymentMethod,
                      title: "Visa / Mastercard",
                      desc: "SSLCommerz gateway placeholder",
                      icon: CreditCard,
                    },
                  ].map((option) => {
                    const Icon = option.icon;
                    const active = paymentMethod === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setPaymentMethod(option.id)}
                        aria-pressed={active}
                        className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                          active
                            ? "border-navy bg-oat/70 shadow-2xs"
                            : "border-linen bg-ivory hover:border-navy/40"
                        }`}
                      >
                        <Icon className="w-5 h-5 text-navy shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <p className="text-sm font-bold text-navy">{option.title}</p>
                          <p className="text-xs text-navy/65 mt-0.5">{option.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT: Order Summary */}
            <aside className="lg:col-span-5 rounded-3xl bg-white border border-linen p-6 sm:p-8 space-y-5 sticky top-28">
              <h2 className="font-serif text-xl font-medium text-navy">
                Order Summary
              </h2>

              <ul className="divide-y divide-linen max-h-72 overflow-y-auto pr-1">
                {items.map((item) => (
                  <li
                    key={`${item.productId}-${item.size}-${item.color}`}
                    className="py-3 flex items-center gap-3"
                  >
                    <div className="relative w-14 aspect-[3/4] rounded-lg overflow-hidden bg-oat shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name.en}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-navy truncate">
                        {item.name.en}
                      </p>
                      <p className="text-[11px] text-navy/60">
                        {item.size} · {item.color} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-navy shrink-0">
                      {formatBDT(item.price * item.quantity, "en")}
                    </span>
                  </li>
                ))}
              </ul>

              <dl className="space-y-2.5 pt-3 border-t border-linen text-sm">
                <div className="flex justify-between">
                  <dt className="text-navy/70">Subtotal</dt>
                  <dd className="font-semibold text-navy">
                    {formatBDT(subtotal, "en")}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-navy/70 inline-flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
                    <span>
                      Delivery ({isDhaka ? "Inside Dhaka" : "Outside Dhaka"})
                    </span>
                  </dt>
                  <dd className="font-semibold text-sage">
                    {shippingFee === 0 ? "FREE" : formatBDT(shippingFee, "en")}
                  </dd>
                </div>
                <div className="flex justify-between pt-3 border-t border-linen text-lg font-bold text-navy">
                  <dt>Total Payable</dt>
                  <dd>{formatBDT(grandTotal, "en")}</dd>
                </div>
              </dl>

              <button
                type="submit"
                id="checkout-place-order"
                className="w-full rounded-full bg-terracotta py-4 px-6 text-sm font-bold text-white hover:bg-terracotta-dark transition-colors shadow-md cursor-pointer"
              >
                Place Order · {formatBDT(grandTotal, "en")}
              </button>

              <p className="text-[11px] text-navy/60 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
                <span>7-Day Easy Size Exchange · Direct from Children Place Ltd.</span>
              </p>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
}
