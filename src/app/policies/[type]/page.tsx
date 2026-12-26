import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { siteConfig } from "@/lib/data";

const POLICIES: Record<
  string,
  { title: string; updated: string; sections: { heading: string; body: string }[] }
> = {
  "return-exchange": {
    title: "Return & Exchange Policy",
    updated: "December 2026",
    sections: [
      {
        heading: "7-Day Easy Size Exchange",
        body: "If an outfit doesn't fit your child as expected, you may request an exchange within 7 calendar days of delivery across Dhaka and all 64 districts of Bangladesh.",
      },
      {
        heading: "Condition Requirements",
        body: "Garments must be unworn, unwashed, with original Children Place Ltd. hangtags intact. For hygiene reasons, newborn undergarments and opened sock packs are non-returnable unless defective.",
      },
      {
        heading: "How to Request an Exchange",
        body: `Contact our support desk via WhatsApp (${siteConfig.brand.contact.phoneDisplay}) or email (${siteConfig.brand.contact.supportEmail}) with your Order Reference (CPL-XXXXXX) and preferred replacement size.`,
      },
    ],
  },
  delivery: {
    title: "Delivery Information (Bangladesh)",
    updated: "December 2026",
    sections: [
      {
        heading: "Delivery Zones & Charges",
        body: `Inside Dhaka Metro: ৳${siteConfig.shipping.dhaka} (24–48 hours). Outside Dhaka (all 64 districts): ৳${siteConfig.shipping.outsideDhaka} (2–4 business days). Enjoy FREE delivery nationwide on orders of ৳${siteConfig.shipping.freeThreshold.toLocaleString()} or more.`,
      },
      {
        heading: "Payment Options",
        body: "We support Cash on Delivery (COD) nationwide, as well as bKash, Nagad, and card payment options.",
      },
      {
        heading: "Safe Moisture-Controlled Packaging",
        body: "Every order is metal-checked and packed cleanly straight from our compliant fulfillment studio in Dhaka.",
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    updated: "December 2026",
    sections: [
      {
        heading: "Information We Collect",
        body: "We collect only the details necessary to fulfill your order and provide customer care — your name, delivery address, mobile number, and optional email address.",
      },
      {
        heading: "How We Protect Your Data",
        body: "Children Place Ltd. never sells or shares customer phone numbers or personal details with third-party marketers. Data is used strictly for courier delivery and order confirmation.",
      },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    updated: "December 2026",
    sections: [
      {
        heading: "Pricing & Currency",
        body: "All retail prices are displayed in Bangladeshi Taka (৳ / BDT) inclusive of applicable VAT (VAT RC: BIN000151887-0503).",
      },
      {
        heading: "Order Verification",
        body: "Orders placed via Cash on Delivery may receive a brief confirmation call or SMS from our Dhaka dispatch team prior to courier handoff.",
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(POLICIES).map((type) => ({ type }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ type: string }>;
}): Promise<Metadata> {
  const { type } = await params;
  const policy = POLICIES[type];
  return { title: policy ? policy.title : "Policy" };
}

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;
  const policy = POLICIES[type];
  if (!policy) notFound();

  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta mb-2">
          Store Policies · Updated {policy.updated}
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-medium text-navy mb-8">
          {policy.title}
        </h1>

        <div className="rounded-3xl bg-white border border-linen p-7 sm:p-10 space-y-6">
          {policy.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="font-serif text-xl font-medium text-navy mb-2">
                {sec.heading}
              </h2>
              <p className="text-sm leading-relaxed text-navy/80">{sec.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold">
          {Object.entries(POLICIES).map(([key, p]) => (
            <Link
              key={key}
              href={`/policies/${key}`}
              className={`rounded-full px-4 py-2 border ${
                key === type
                  ? "bg-navy text-white border-navy"
                  : "bg-white text-navy border-linen hover:bg-oat"
              }`}
            >
              {p.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
