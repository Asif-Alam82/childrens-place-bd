"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Award,
  Sun,
  HeartHandshake,
  Scissors,
  Factory,
  Ship,
  CheckCircle2,
  Layers,
  Users,
} from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { categories, products, siteConfig } from "@/lib/data";
import { assetPath } from "@/lib/format";

type TabFilter = "all" | "baby" | "boys" | "girls" | "accessories";

interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  ctaStyle: string;
  eyebrowStyle: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "export-kidswear",
    eyebrow: "Children Place Ltd. · Est. 1993 · Bangladesh",
    title: "Kids Wear Under One Compliant Roof",
    subtitle:
      "A premier Bangladeshi manufacturer of knit (60%) and woven (40%) children's apparel — specialized in set items, in-house embellishments, and needle-safe production for global retail brands.",
    ctaLabel: "Explore Products",
    ctaHref: "/products",
    secondaryLabel: "Tour Our Factory",
    secondaryHref: "/factory",
    image: assetPath("/images/banners/hero-kidswear.jpg"),
    imageAlt:
      "Children wearing export-grade cotton shirts, floral dresses, and knit rompers manufactured by Children Place Ltd.",
    imagePosition: "object-[72%_center] lg:object-right",
    ctaStyle: "bg-navy hover:bg-terracotta text-white",
    eyebrowStyle: "text-terracotta",
  },
  {
    id: "atelier-manufacturing",
    eyebrow: "800,000+ Pieces Monthly · 66-Line Expansion",
    title: "In-House Embroidery, Prints & AOP Precision",
    subtitle:
      "From metallic & sequin embroidery to pigment, puff, glitter, rubber chest prints, and our dedicated All-Over Print unit — orchestrated through integrated ERP & Traffic Light Systems.",
    ctaLabel: "Factory & Capabilities",
    ctaHref: "/factory",
    secondaryLabel: "About Us",
    secondaryHref: "/about",
    image: assetPath("/images/brand/atelier-craft.jpg"),
    imageAlt:
      "Skilled garment artisan inspecting children's organic cotton stitching in a bright modern compliant factory in Bangladesh",
    imagePosition: "object-center",
    ctaStyle: "bg-sage hover:bg-[#178373] text-white",
    eyebrowStyle: "text-sage",
  },
  {
    id: "global-retail-partner",
    eyebrow: "Trusted Across USA, Europe & Japan",
    title: "Ethical, Sustainable & Metal-Checked Safe",
    subtitle:
      "Aligned with WRAP, ACCORD, OEKO-TEX® Standard 100, SMETA/Sedex, BSCI & ZDHC — delivering competitive, port-proximate manufacturing with solar energy and worker welfare at heart.",
    ctaLabel: "Partner With Us",
    ctaHref: "/contact",
    secondaryLabel: "View Product Portfolio",
    secondaryHref: "/products",
    image: assetPath("/images/banners/lifestyle-editorial-play.jpg"),
    imageAlt:
      "Smiling children in soft pastel linen-cotton fashion representing Children Place Ltd. international export programmes",
    imagePosition: "object-center",
    ctaStyle: "bg-terracotta hover:bg-terracotta-dark text-white",
    eyebrowStyle: "text-sky",
  },
];

const MANUFACTURING_STATS = [
  {
    value: "30+ Yrs",
    label: "Manufacturing Heritage",
    sub: "Established in Bangladesh",
    bg: "bg-[#FFF0ED] border-[#F9C9BF]",
    accent: "text-terracotta",
  },
  {
    value: "800K+",
    label: "Monthly Capacity",
    sub: "400,000 sets / month",
    bg: "bg-[#E6F7F4] border-[#BFE7DF]",
    accent: "text-sage",
  },
  {
    value: "60 / 40",
    label: "Knit & Woven Mix",
    sub: "Specialized in set items",
    bg: "bg-[#EDF5FD] border-[#C5DFF7]",
    accent: "text-sky",
  },
  {
    value: "66 Lines",
    label: "Factory Scale",
    sub: "22 running · 44 expanding",
    bg: "bg-[#FFF5E6] border-[#F7DFB5]",
    accent: "text-[#B87D0E]",
  },
  {
    value: "1,239",
    label: "Skilled Workforce",
    sub: "867 female · 372 male",
    bg: "bg-[#FDF0F3] border-[#F4C8D4]",
    accent: "text-berry",
  },
];

const CATEGORY_PILLS: Record<string, string> = {
  baby: "bg-[#E6F7F4] text-[#146B5E]",
  boys: "bg-[#EDF5FD] text-[#1F5C99]",
  girls: "bg-[#FDF0F3] text-[#B83B5E]",
  accessories: "bg-[#FFF5E6] text-[#9E6208]",
};

const FACTORY_PILLARS = [
  {
    icon: Scissors,
    title: "In-House Embellishments",
    text: "Metallic & sequin embroidery, pigment, puff, glitter & rubber chest prints, plus our dedicated All-Over Print (AOP) facility.",
    color: "bg-[#FFF0ED] text-terracotta",
  },
  {
    icon: ShieldCheck,
    title: "Needle-Safe & Metal-Checked",
    text: "Stringent needle-safety protocols, 100% metal detection prior to packing, and moisture-controlled garment rooms.",
    color: "bg-[#E6F7F4] text-sage",
  },
  {
    icon: Layers,
    title: "ERP, SMV & Lean Planning",
    text: "Integrated ERP, 6-week rolling Line Plan, Critical Path tracking, MOP reports, and Traffic Light System (TLS) on every line.",
    color: "bg-[#EDF5FD] text-sky",
  },
  {
    icon: Sun,
    title: "Eco & Worker Welfare",
    text: "Solar power, servo motors, rainwater harvesting, water treatment, free transport, subsidized meals, healthcare & provident fund.",
    color: "bg-[#FFF5E6] text-[#B87D0E]",
  },
];

export function HomePageClient() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [activeTab, setActiveTab] = useState<TabFilter>("all");

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const currentSlide = HERO_SLIDES[slideIndex];

  const filteredPortfolio = useMemo(() => {
    if (activeTab === "all") return products.slice(0, 8);
    if (activeTab === "accessories") {
      return products.filter((p) => p.productType === "accessories");
    }
    return products.filter((p) => p.category === activeTab);
  }, [activeTab]);

  const tabs: { id: TabFilter; label: string }[] = [
    { id: "all", label: "All Programmes" },
    { id: "baby", label: "Baby & Infant" },
    { id: "boys", label: "Boys' Sets" },
    { id: "girls", label: "Girls' Dresses" },
    { id: "accessories", label: "Accessories" },
  ];

  const buyersMarquee = [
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
    <div className="w-full overflow-x-clip">
      {/* 1. FULL-WIDTH DYNAMIC CAMPAIGN HERO */}
      <section
        aria-label="Children Place Ltd Highlights"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative w-full min-h-[560px] sm:min-h-[620px] lg:min-h-[660px] flex items-center bg-oat overflow-hidden"
      >
        <div className="absolute inset-0">
          {HERO_SLIDES.map((slide, idx) => (
            <Image
              key={slide.id}
              src={slide.image}
              alt={slide.imageAlt}
              fill
              priority={idx === 0}
              sizes="100vw"
              className={`object-cover transition-opacity duration-700 ${slide.imagePosition} ${
                idx === slideIndex ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            />
          ))}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ivory/96 via-ivory/72 to-ivory/15 sm:bg-[linear-gradient(90deg,rgba(255,253,249,0.96)_0%,rgba(255,253,249,0.89)_37%,rgba(255,253,249,0.32)_56%,rgba(255,253,249,0)_75%)]"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div key={currentSlide.id} className="max-w-xl animate-fade-up">
            <p
              className={`text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] mb-4 ${currentSlide.eyebrowStyle}`}
            >
              {currentSlide.eyebrow}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.55rem] font-medium leading-[1.09] tracking-[-0.02em] text-navy">
              {currentSlide.title}
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-navy/80 max-w-lg">
              {currentSlide.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href={currentSlide.ctaHref}
                id="hero-cta-primary"
                className={`inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold shadow-md transition-all hover:gap-3 ${currentSlide.ctaStyle}`}
              >
                <span>{currentSlide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href={currentSlide.secondaryHref}
                id="hero-cta-secondary"
                className="inline-flex items-center gap-2 rounded-full border border-navy/25 bg-white/90 backdrop-blur-xs px-7 py-3.5 text-sm font-semibold text-navy hover:bg-white transition-colors"
              >
                <span>{currentSlide.secondaryLabel}</span>
              </Link>
            </div>

            {/* Carousel Controls */}
            <div className="mt-10 flex items-center gap-4">
              <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === slideIndex}
                    aria-label={`Slide ${idx + 1}: ${s.title}`}
                    onClick={() => setSlideIndex(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === slideIndex
                        ? "w-9 bg-navy"
                        : "w-2.5 bg-navy/25 hover:bg-navy/50"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1.5 ml-1">
                <button
                  type="button"
                  id="hero-prev-slide"
                  onClick={() =>
                    setSlideIndex(
                      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                    )
                  }
                  aria-label="Previous slide"
                  className="w-8 h-8 rounded-full border border-navy/20 bg-white/85 flex items-center justify-center text-navy hover:bg-navy hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  id="hero-next-slide"
                  onClick={() =>
                    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)
                  }
                  aria-label="Next slide"
                  className="w-8 h-8 rounded-full border border-navy/20 bg-white/85 flex items-center justify-center text-navy hover:bg-navy hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COLORFUL MANUFACTURING CAPACITY SNAPSHOT */}
      <section aria-label="Factory At a Glance" className="py-10 sm:py-12 bg-white border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
            {MANUFACTURING_STATS.map((stat) => (
              <div
                key={stat.label}
                className={`rounded-2xl border p-4 sm:p-5 transition-transform hover:-translate-y-0.5 ${stat.bg}`}
              >
                <p className={`font-serif text-2xl sm:text-[1.75rem] font-semibold ${stat.accent}`}>
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-bold text-navy">{stat.label}</p>
                <p className="mt-0.5 text-[11px] text-navy/65">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ANIMATED GLOBAL EXPORT CLIENTS MARQUEE */}
      <section aria-label="Global Export Clients" className="py-9 bg-navy text-ivory overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-ochre">
            Trusted Manufacturing Partner for Leading Global Fashion Brands
          </p>
        </div>
        <div className="relative w-full overflow-hidden">
          <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
            {[...buyersMarquee, ...buyersMarquee].map((buyer, index) => (
              <span
                key={`${buyer}-${index}`}
                className="font-serif text-lg sm:text-xl font-medium tracking-wide text-white/85 flex items-center gap-12"
              >
                <span>{buyer}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-ochre/70" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PRODUCT PROGRAMMES BY SEGMENT */}
      <section className="py-16 sm:py-22 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta mb-2">
                Specialized in Set Items · Knit &amp; Woven
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy tracking-tight">
                Apparel Manufacturing Programmes
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-terracotta transition-colors"
            >
              <span>View full product portfolio</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}`}
                className="group relative rounded-3xl overflow-hidden bg-oat border border-linen aspect-[3/4] flex flex-col justify-end shadow-2xs hover:shadow-xl transition-all duration-300"
              >
                <Image
                  src={cat.image}
                  alt={cat.imageAlt.en}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-deep/92 via-navy-deep/35 to-transparent"
                />
                <div className="relative z-10 p-6 text-white">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] mb-2.5 ${
                      CATEGORY_PILLS[cat.id] ?? "bg-white text-navy"
                    }`}
                  >
                    {cat.ageLabel.en}
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-white">
                    {cat.name.en}
                  </h3>
                  <p className="mt-1.5 text-xs text-white/85 leading-relaxed line-clamp-2">
                    {cat.description.en}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PRODUCT PORTFOLIO PREVIEW (Zero Retail Pricing) */}
      <section className="py-16 sm:py-22 bg-white border-y border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-sage mb-2">
                Export Sample Showcase
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy tracking-tight">
                Signature Garment Portfolio
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter product portfolio"
              className="flex flex-wrap items-center gap-2"
            >
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-navy text-white shadow-xs"
                        : "bg-ivory text-navy/75 border border-linen hover:bg-oat hover:text-navy"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredPortfolio.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-navy px-8 py-3.5 text-sm font-bold text-white hover:bg-terracotta transition-colors shadow-sm"
            >
              <span>Explore All Garment Styles</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. FACTORY EXCELLENCE & IN-HOUSE CAPABILITIES */}
      <section className="py-16 sm:py-22 mint-surface border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-sage inline-flex items-center gap-1.5">
                <Factory className="w-4 h-4" aria-hidden="true" />
                <span>Our Factory &amp; Infrastructure</span>
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy leading-tight">
                End-to-End Knit &amp; Woven Production Built for Global Buyers
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-navy/80">
                Children Place Ltd. combines 100% cotton single jersey,
                polyester knits, crepe, denim, rayon, and linen sourcing with
                in-house embroidery, chest printing, and All-Over Print (AOP)
                infrastructure — delivering cost-competitive, high-compliance
                manufacturing from sample development to final shipment.
              </p>

              <ul className="space-y-2.5 pt-1 text-sm text-navy font-medium">
                {[
                  "Annual capacity of 4.0M woven & 5.0M knit sets (expanding to 66 lines / 2,112 machines)",
                  "Full Traffic Light System (TLS), integrated ERP & 6-week rolling Line Plan",
                  "100% metal detection checks before packaging & moisture-controlled rooms",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  href="/factory"
                  className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-bold text-white hover:bg-sage transition-colors"
                >
                  <span>Explore Factory &amp; Compliance</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border-4 border-white bg-oat">
                <Image
                  src={siteConfig.brandStoryTeaser.image}
                  alt={siteConfig.brandStoryTeaser.imageAlt.en}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4 Factory Pillars */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FACTORY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl bg-white border border-linen p-5 shadow-2xs"
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3.5 ${pillar.color}`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-base font-semibold text-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-navy/70">
                    {pillar.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. WHY BANGLADESH & GLOBAL COMPLIANCE */}
      <section className="py-16 sm:py-22 sunlit-surface border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta">
              Strategic Sourcing Advantage · Bangladesh
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy leading-tight">
              The World&apos;s Second-Largest Garment Exporter — Backed by 30+ Years of Excellence
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-navy/80">
              Positioned as a bridge between South and East Asia, Bangladesh
              combines skilled garment craftsmanship, competitive pricing, and
              modernized compliance. Children Place Ltd. pairs port-accessible
              logistics with multi-skilled technical product development teams
              serving global apparel programmes.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="rounded-2xl bg-white border border-linen p-4">
                <Ship className="w-5 h-5 text-sky mb-2" aria-hidden="true" />
                <p className="text-sm font-bold text-navy">Port-Accessible Shipping</p>
                <p className="text-xs text-navy/65 mt-1">
                  Streamlined logistics and on-time global deliveries to USA, EU &amp; Japan.
                </p>
              </div>
              <div className="rounded-2xl bg-white border border-linen p-4">
                <Users className="w-5 h-5 text-terracotta mb-2" aria-hidden="true" />
                <p className="text-sm font-bold text-navy">Multi-Skilled Teams</p>
                <p className="text-xs text-navy/65 mt-1">
                  Experienced sample makers, merchandisers &amp; industrial engineers.
                </p>
              </div>
              <div className="rounded-2xl bg-white border border-linen p-4">
                <HeartHandshake className="w-5 h-5 text-sage mb-2" aria-hidden="true" />
                <p className="text-sm font-bold text-navy">Compliant &amp; Competitive</p>
                <p className="text-xs text-navy/65 mt-1">
                  International ethical audits with superior cost competitiveness.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-white border border-linen p-7 sm:p-8 shadow-sm space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sage inline-flex items-center gap-1.5">
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>Compliance &amp; Certifications</span>
            </p>
            <h3 className="font-serif text-2xl font-medium text-navy">
              Audited for Ethical, Fire &amp; Chemical Safety
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {siteConfig.brandStoryTeaser.certifications.map((cert) => (
                <div
                  key={cert}
                  className="flex items-center gap-2 rounded-xl bg-ivory border border-linen px-3.5 py-2.5 text-xs font-bold text-navy"
                >
                  <CheckCircle2 className="w-4 h-4 text-sage shrink-0" aria-hidden="true" />
                  <span>{cert}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-navy/65 leading-relaxed">
              Includes WRAP, ACCORD on Fire &amp; Building Safety, OEKO-TEX®
              Standard 100, SMETA/Sedex Ethical Trade Audit, BSCI (on process),
              and ZDHC Zero Discharge of Hazardous Chemicals alignment.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-terracotta hover:text-navy transition-colors"
            >
              <span>Read full company profile</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. B2B PARTNERSHIP CTA BANNER */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-navy via-[#20426E] to-[#1D6B63] text-white px-7 py-11 sm:px-14 sm:py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-lg">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-ochre mb-2">
                OEM / ODM Export Partnerships
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-white">
                Partner With Children Place Ltd. for Your Next Apparel Programme
              </h2>
              <p className="mt-2.5 text-sm text-white/85 leading-relaxed">
                Connect directly with our leadership &amp; merchandising desk for
                fabric swatches, sample development, capacity booking, or factory
                audit visits in Bangladesh.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact"
                className="rounded-full bg-white text-navy px-7 py-3.5 text-sm font-bold hover:bg-oat transition-colors"
              >
                Contact Export Desk
              </Link>
              <Link
                href="/factory"
                className="rounded-full border border-white/30 bg-white/10 text-white px-7 py-3.5 text-sm font-bold hover:bg-white/20 transition-colors"
              >
                Factory Profile
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
