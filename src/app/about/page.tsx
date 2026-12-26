import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Compass,
  Eye,
  Sparkles,
  Award,
  Factory,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us — Company Profile, Mission & Vision",
  description:
    "Learn about Children Place Ltd. (Est. 1993, Bangladesh) — our mission, vision, strengths, leadership, global buyers, and 30+ years of children's apparel excellence.",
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
    "Skiva International Inc.",
    "IFG Inc.",
    "FO International",
    "Mon Petit",
    "Sweet 'n Sassy",
    "Real Love",
    "G&W Industries",
    "Nishimatsuya",
    "Jichodo",
    "Morini",
  ];

  const profileRows = [
    { label: "Name of the Factory", value: "Children Place Limited (Est. 1993)" },
    { label: "Trade License Number", value: siteConfig.brand.tradeLicense },
    { label: "VAT RC Number", value: siteConfig.brand.vatNumber },
    { label: "Tax Identification Number (TIN)", value: siteConfig.brand.tinNumber },
    {
      label: "Compliance & Certifications",
      value: "WRAP, ACCORD, OEKO-TEX® 100, SEDEX-SMETA, BSCI (on process), ZDHC",
    },
    {
      label: "Product Range",
      value:
        "Kid's Fashion Programme (T-Shirt, Pant, Legging, Shortall, S&P, Romper, Panty, Dress Sets) & Men's / Ladies' Shirt, Skirt, Pant, Padded Jacket & Denim Jacket",
    },
    {
      label: "Production Capacity",
      value: "800,000 pcs / 400,000 sets monthly · 4.0M Woven & 5.0M Knit sets annually",
    },
    { label: "Number of Employees", value: "1,239 Total (Female: 867 · Male: 372)" },
    {
      label: "Machines & Expansion Plan",
      value: "770 Machine Sets running · Expanding up to 2,112 Machines / 66 Lines",
    },
  ];

  return (
    <div className="bg-ivory min-h-screen">
      {/* Editorial Hero */}
      <section className="bg-white border-b border-linen py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta">
              About Children Place Ltd. · Est. {siteConfig.brand.foundedYear}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-navy leading-tight">
              Where Threads Weave Stories &amp; Stitches Craft Dreams
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-navy/80">
              In a world where threads weave stories and stitches craft dreams,{" "}
              <strong>Children Place Ltd.</strong> stands as a pioneer in
              crafting knit and woven children&apos;s apparel in Bangladesh. Our
              passion lies in curating clothing ensembles that capture the
              essence of childhood joy while meeting the highest global
              compliance and quality standards.
            </p>
            <p className="text-sm leading-relaxed text-navy/75">
              Backed by over 25–30 years of consistent growth, integrated ERP
              production planning, and a loyal, multi-skilled team of 1,239
              professionals, we serve leading international retail houses across
              the USA, Europe, and Japan.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lg bg-oat">
              <Image
                src={siteConfig.brandStoryTeaser.image}
                alt="Children Place Ltd skilled apparel manufacturing atelier in Bangladesh"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Strengths & Vision (Directly from Brochure) */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-3xl bg-white border border-linen border-t-4 border-t-terracotta p-7 space-y-3 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-[#FFF0ED] text-terracotta flex items-center justify-center">
              <Compass className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-2xl font-medium text-navy">Our Mission</h2>
            <p className="text-sm leading-relaxed text-navy/80">
              To be a world-class manufacturer of high-quality Children&apos;s,
              Men&apos;s, and Ladies&apos; apparel in Asia by delivering
              unrivaled expertise, reliable on-time service, and a deeply
              ingrained dedication to perfection in every garment.
            </p>
          </div>

          <div className="rounded-3xl bg-white border border-linen border-t-4 border-t-sky p-7 space-y-3 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-[#EDF5FD] text-sky flex items-center justify-center">
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-2xl font-medium text-navy">Our Strengths</h2>
            <ul className="space-y-2 text-sm text-navy/80">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky shrink-0 mt-0.5" aria-hidden="true" />
                <span>Specialized in niche kids programmes, school wear, uniforms &amp; fast-fashion</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky shrink-0 mt-0.5" aria-hidden="true" />
                <span>Multi-skilled technical product development &amp; sample-making teams</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky shrink-0 mt-0.5" aria-hidden="true" />
                <span>Diverse knit &amp; woven range with loyal, experienced management</span>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl bg-white border border-linen border-t-4 border-t-sage p-7 space-y-3 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-[#E6F7F4] text-sage flex items-center justify-center">
              <Eye className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-2xl font-medium text-navy">Our Vision</h2>
            <p className="text-sm leading-relaxed text-navy/80">
              To continue expanding alongside our global retail partners while
              caring deeply for our workforce and community — keeping worker
              welfare, environmental stewardship, and sustainability at the
              forefront of our future.
            </p>
          </div>
        </div>
      </section>

      {/* Official Company Profile Fact Sheet */}
      <section className="py-16 bg-white border-y border-linen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sage mb-2">
              Corporate Fact Sheet
            </p>
            <h2 className="font-serif text-3xl font-medium text-navy">
              Company Profile at a Glance
            </h2>
          </div>

          <div className="overflow-hidden rounded-3xl border border-linen">
            <dl className="divide-y divide-linen bg-white">
              {profileRows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 px-6 py-4 hover:bg-ivory/70"
                >
                  <dt className="sm:col-span-4 text-xs font-bold uppercase tracking-wider text-navy/65">
                    {row.label}
                  </dt>
                  <dd className="sm:col-span-8 text-sm font-medium text-navy">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Global Export Buyers & Board of Directors */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="rounded-3xl bg-white border border-linen p-8 sm:p-10 space-y-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta inline-flex items-center gap-1.5">
            <Award className="w-4 h-4" aria-hidden="true" />
            <span>Global Customer Portfolio</span>
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy">
            International Retailers &amp; Brands We Manufacture For
          </h2>
          <div className="flex flex-wrap gap-2.5 pt-1">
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

        <div className="rounded-3xl bg-white border border-linen p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-navy/55">
              Board of Directors
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy">
              Direct Leadership Accessibility
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {siteConfig.brand.contact.leadershipEmails.map((leader) => (
                <div
                  key={leader.email}
                  className="rounded-2xl bg-ivory border border-linen p-4"
                >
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
              href="/factory"
              className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-bold text-white hover:bg-sage transition-colors"
            >
              <Factory className="w-4 h-4" aria-hidden="true" />
              <span>View Factory</span>
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full border border-navy/25 px-7 py-3.5 text-sm font-semibold text-navy hover:border-navy transition-colors"
            >
              <span>View Products</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
