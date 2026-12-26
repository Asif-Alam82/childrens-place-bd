import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  Sun,
  HeartHandshake,
  Scissors,
  Factory,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Heritage, Craft & Compliance",
  description:
    "Discover Children Place Ltd. — pioneering knit and woven children's apparel in Bangladesh since 1993 with WRAP, ACCORD, OEKO-TEX® 100, and SEDEX standards.",
};

export default function AboutPage() {
  const globalBuyers = [
    "LC Waikiki",
    "French Toast",
    "Allura Import Inc.",
    "dELiA*s",
    "Duck Duck Goose",
    "Global Fashion Group",
    "Golden Touch Inc.",
    "Skiva International",
    "Mon Petit",
    "Sweet 'n Sassy",
    "Real Love",
    "G&W Industries",
    "Nishimatsuya",
    "Jichodo",
    "Morini",
  ];

  return (
    <div className="bg-ivory min-h-screen">
      {/* Editorial Hero */}
      <section className="bg-white border-b border-linen py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta">
              Est. {siteConfig.brand.foundedYear} · Bangladesh
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-navy leading-tight">
              Where Threads Weave Stories &amp; Stitches Craft Childhood Joy
            </h1>
            <p className="text-base leading-relaxed text-navy/80">
              For over three decades, <strong>Children Place Ltd.</strong> has
              stood as a pioneer in crafting knit (60%) and woven (40%)
              children&apos;s apparel in Bangladesh — uniting world-class export
              manufacturing with genuine care for every child who wears our
              garments.
            </p>
            <p className="text-sm leading-relaxed text-navy/75">
              From 100% combed cotton single jersey and soft brushed twill to
              in-house metallic embroidery, pigment/puff chest prints, and our
              dedicated All-Over Print (AOP) unit, everything happens under one
              compliant roof.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lg bg-oat">
              <Image
                src={siteConfig.brandStoryTeaser.image}
                alt={siteConfig.brandStoryTeaser.imageAlt.en}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Factory Facts */}
      <section className="py-12 bg-navy text-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            { num: "800,000+", label: "Monthly Piece Capacity (400K Sets)" },
            { num: "1,239", label: "Skilled Artisans (867 Female · 372 Male)" },
            { num: "66 Lines", label: "22 Running · Expanding to 2,112 Machines" },
            { num: "100%", label: "Metal-Checked & Needle-Safe Garments" },
          ].map((item) => (
            <div key={item.label} className="p-3">
              <p className="font-serif text-3xl sm:text-4xl font-semibold text-ochre">
                {item.num}
              </p>
              <p className="mt-1.5 text-xs text-ivory/80">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Manufacturing Excellence, Safety, Welfare & Sustainability */}
      <section className="py-16 sm:py-22 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sage mb-2">
            Our Standards
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy">
            Built on Precision, Child Safety &amp; Responsibility
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <div className="rounded-3xl bg-white border border-linen p-7 space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-[#FFF0ED] text-terracotta flex items-center justify-center">
              <Scissors className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-serif text-xl font-medium text-navy">
              In-House Embellishments &amp; ERP Precision
            </h3>
            <p className="text-sm leading-relaxed text-navy/75">
              Our integrated ERP system, industrial engineers, and Traffic Light
              System (TLS) orchestrate every production line with lean
              manufacturing discipline — paired with in-house embroidery, chest
              prints (pigment, puff, glitter, rubber), and All-Over Print (AOP).
            </p>
          </div>

          <div className="rounded-3xl bg-white border border-linen p-7 space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-[#E6F7F4] text-sage flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-serif text-xl font-medium text-navy">
              Unwavering Child Safety &amp; Garment Care
            </h3>
            <p className="text-sm leading-relaxed text-navy/75">
              Every single stitch adheres to stringent needle-safety
              regulations. Finished garments undergo meticulous metal detection
              checks before packaging and rest in moisture-controlled rooms to
              preserve softness and freshness.
            </p>
          </div>

          <div className="rounded-3xl bg-white border border-linen p-7 space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-[#EDF5FD] text-sky flex items-center justify-center">
              <HeartHandshake className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-serif text-xl font-medium text-navy">
              Workforce Welfare &amp; Fire Safety
            </h3>
            <p className="text-sm leading-relaxed text-navy/75">
              We provide subsidized meals, free transportation, monthly 100%
              attendance bonuses, free medical care (with trained first-aid
              personnel for every 150 employees), provident fund benefits,
              RCD-protected power, and central wet-hydrant fire defense systems.
            </p>
          </div>

          <div className="rounded-3xl bg-white border border-linen p-7 space-y-3">
            <div className="w-11 h-11 rounded-2xl bg-[#FFF5E6] text-[#B87D0E] flex items-center justify-center">
              <Sun className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-serif text-xl font-medium text-navy">
              Environmental Stewardship &amp; Sustainability
            </h3>
            <p className="text-sm leading-relaxed text-navy/75">
              Eco-consciousness is woven into our daily operations: solar
              electricity adoption, energy-efficient servo motors, factory-wide
              LED lighting, rainwater harvesting, advanced water treatment, and
              recycled raw material sourcing wherever possible.
            </p>
          </div>
        </div>
      </section>

      {/* Certifications & Global Buyers */}
      <section className="py-16 bg-white border-y border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sage inline-flex items-center gap-1.5">
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>Compliance &amp; Certifications</span>
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy">
              Aligned with Global Ethical &amp; Textile Standards
            </h2>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {siteConfig.brandStoryTeaser.certifications.map((cert) => (
                <span
                  key={cert}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F7F4] text-[#146B5E] px-4 py-2 text-xs font-bold"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  {cert}
                </span>
              ))}
            </div>
            <p className="text-xs text-navy/60 pt-2">
              Trade License: {siteConfig.brand.tradeLicense} · VAT RC:{" "}
              {siteConfig.brand.vatNumber} · TIN: {siteConfig.brand.tinNumber}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta inline-flex items-center gap-1.5">
              <Factory className="w-4 h-4" aria-hidden="true" />
              <span>International Retail Partners</span>
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy">
              Trusted Across the USA, Europe &amp; Japan
            </h2>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {globalBuyers.map((buyer) => (
                <span
                  key={buyer}
                  className="rounded-xl border border-linen bg-ivory px-4 py-2 text-xs sm:text-sm font-serif font-medium text-navy"
                >
                  {buyer}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & CTA */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-linen p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-navy/55">
              Board of Directors
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy">
              Guided by Experienced Leadership
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {siteConfig.brand.contact.leadershipEmails.map((leader) => (
                <div key={leader.email} className="rounded-2xl bg-ivory border border-linen p-4">
                  <p className="font-serif font-semibold text-navy">{leader.name}</p>
                  <p className="text-xs text-navy/65">{leader.role.en}</p>
                  <a
                    href={`mailto:${leader.email}`}
                    className="mt-1.5 inline-block text-xs font-semibold text-terracotta hover:underline"
                  >
                    {leader.email}
                  </a>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-bold text-white hover:bg-terracotta transition-colors"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-navy/25 px-7 py-3.5 text-sm font-semibold text-navy hover:border-navy transition-colors"
            >
              <span>Wholesale &amp; Contact</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
