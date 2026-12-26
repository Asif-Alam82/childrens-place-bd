"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  MapPin,
  Mail,
  Clock,
  MessageCircle,
  CheckCircle2,
  Building2,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/lib/data";
import { buildWhatsAppUrl, sanitizeInput } from "@/lib/format";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ContactFormInner() {
  const searchParams = useSearchParams();
  const styleRef = searchParams.get("style") ?? "";

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [market, setMarket] = useState("USA / North America");
  const [inquiryType, setInquiryType] = useState(
    styleRef ? `Sample / FOB Quote (${styleRef})` : "FOB Quote & Order Capacity"
  );
  const [quantity, setQuantity] = useState("5,000 – 25,000 pcs");
  const [message, setMessage] = useState(
    styleRef
      ? `Hello Children Place Ltd., we are interested in Style Reference ${styleRef}. Please share fabric options, sample lead time, and FOB details.`
      : ""
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (sanitizeInput(name).length < 2) next.name = "Please enter your name.";
    if (sanitizeInput(company).length < 2) {
      next.company = "Please enter your company or retail brand name.";
    }
    if (!EMAIL_REGEX.test(sanitizeInput(email))) {
      next.email = "Please enter a valid business email address.";
    }
    if (sanitizeInput(message).length < 10) {
      next.message = "Please describe your programme or inquiry briefly.";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-ivory min-h-screen section-space">
      <div className="container-premium">
        <div className="max-w-2xl mb-10 md:mb-12">
          <p className="eyebrow-label text-terracotta mb-2.5">
            Export &amp; Buyer Merchandising Desk
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-navy tracking-[-0.025em] leading-[1.1]">
            Contact Children Place Ltd.
          </h1>
          <p className="mt-3.5 text-base sm:text-[17px] text-navy/80 leading-[1.68]">
            Connect directly with our directors and merchandising team for
            sample development, capacity booking, FOB quotations, or compliance
            audit visits in Bangladesh.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT: Leadership & Factory Office */}
          <div className="lg:col-span-5">
            <div className="card-elevated p-6 sm:p-8 space-y-5">
              <h2 className="font-serif text-xl font-semibold text-navy inline-flex items-center gap-2">
                <Building2 className="w-5 h-5 text-terracotta" aria-hidden="true" />
                <span>Board of Directors</span>
              </h2>
              <div className="space-y-3.5">
                {siteConfig.brand.contact.leadershipEmails.map((leader) => (
                  <div
                    key={leader.email}
                    className="rounded-xl bg-ivory border border-linen p-4"
                  >
                    <p className="font-serif font-semibold text-navy text-base">
                      {leader.name}
                    </p>
                    <p className="text-xs text-navy/65">{leader.role.en}</p>
                    <a
                      href={`mailto:${leader.email}`}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-terracotta hover:underline"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{leader.email}</span>
                    </a>
                  </div>
                ))}
              </div>

              <ul className="space-y-3 pt-3 border-t border-linen text-sm text-navy/80">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-navy/65 shrink-0 mt-1" aria-hidden="true" />
                  <span>
                    Dhaka, Bangladesh (Port-Accessible Knit &amp; Woven
                    Manufacturing Facility)
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-navy/65 shrink-0 mt-1" aria-hidden="true" />
                  <span>Saturday – Thursday · 9:00 AM – 6:00 PM (BST / GMT+6)</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-navy/65">
                  <ShieldCheck className="w-4 h-4 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Trade License: {siteConfig.brand.tradeLicense} · VAT:{" "}
                    {siteConfig.brand.vatNumber} · TIN: {siteConfig.brand.tinNumber}
                  </span>
                </li>
              </ul>

              <a
                href={buildWhatsAppUrl(
                  siteConfig.brand.contact.whatsappNumber,
                  "Hello Children Place Ltd., I would like to connect with your merchandising desk regarding apparel manufacturing."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1E9E52] py-3.5 px-5 text-sm font-semibold text-white hover:bg-[#198746] transition-colors shadow-xs"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Export Desk</span>
              </a>
            </div>
          </div>

          {/* RIGHT: B2B Quote / Sample Request Form */}
          <div className="lg:col-span-7 card-elevated p-6 sm:p-9">
            {submitted ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-15 h-15 rounded-full bg-sage-soft text-sage mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-2xl font-semibold text-navy">
                  Business Inquiry Received
                </h2>
                <p className="text-base text-navy/75 max-w-md mx-auto">
                  Thank you, <strong>{name}</strong> ({company}). Our
                  merchandising team will respond to <strong>{email}</strong>{" "}
                  within 1 business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h2 className="font-serif text-2xl font-semibold text-navy tracking-tight">
                  Request Sample, Capacity or FOB Quote
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="b2b-name" className="block text-xs font-bold text-navy mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="b2b-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full rounded-xl border border-linen bg-ivory px-4 py-3 text-sm text-navy focus:bg-white focus:border-navy transition-colors"
                    />
                    {errors.name && <p className="mt-1 text-xs text-terracotta font-medium">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="b2b-company" className="block text-xs font-bold text-navy mb-1.5">
                      Company / Retail Brand *
                    </label>
                    <input
                      id="b2b-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g., Global Apparel Group"
                      className="w-full rounded-xl border border-linen bg-ivory px-4 py-3 text-sm text-navy focus:bg-white focus:border-navy transition-colors"
                    />
                    {errors.company && (
                      <p className="mt-1 text-xs text-terracotta font-medium">{errors.company}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="b2b-email" className="block text-xs font-bold text-navy mb-1.5">
                      Business Email *
                    </label>
                    <input
                      id="b2b-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="buyer@company.com"
                      className="w-full rounded-xl border border-linen bg-ivory px-4 py-3 text-sm text-navy focus:bg-white focus:border-navy transition-colors"
                    />
                    {errors.email && <p className="mt-1 text-xs text-terracotta font-medium">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="b2b-market" className="block text-xs font-bold text-navy mb-1.5">
                      Target Export Market
                    </label>
                    <select
                      id="b2b-market"
                      value={market}
                      onChange={(e) => setMarket(e.target.value)}
                      className="w-full rounded-xl border border-linen bg-ivory px-4 py-3 text-sm text-navy focus:bg-white focus:border-navy transition-colors"
                    >
                      <option>USA / North America</option>
                      <option>Europe / UK</option>
                      <option>Japan / East Asia</option>
                      <option>Middle East / Global</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="b2b-type" className="block text-xs font-bold text-navy mb-1.5">
                      Inquiry Subject
                    </label>
                    <input
                      id="b2b-type"
                      type="text"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="w-full rounded-xl border border-linen bg-ivory px-4 py-3 text-sm text-navy focus:bg-white focus:border-navy transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="b2b-qty" className="block text-xs font-bold text-navy mb-1.5">
                      Estimated Order Volume
                    </label>
                    <select
                      id="b2b-qty"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="w-full rounded-xl border border-linen bg-ivory px-4 py-3 text-sm text-navy focus:bg-white focus:border-navy transition-colors"
                    >
                      <option>Sample Development First</option>
                      <option>2,000 – 5,000 pcs</option>
                      <option>5,000 – 25,000 pcs</option>
                      <option>25,000 – 100,000+ pcs (Programme)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="b2b-message" className="block text-xs font-bold text-navy mb-1.5">
                    Programme Details / Tech Pack Summary *
                  </label>
                  <textarea
                    id="b2b-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share garment types (knit/woven sets, outerwear, infantwear), target fabric GSM, embellishment needs, and shipping window..."
                    className="w-full rounded-xl border border-linen bg-ivory px-4 py-3 text-sm text-navy focus:bg-white focus:border-navy transition-colors"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-terracotta font-medium">{errors.message}</p>
                  )}
                </div>

                <button type="submit" className="btn-primary">
                  Submit Business Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-ivory" />}>
      <ContactFormInner />
    </Suspense>
  );
}
