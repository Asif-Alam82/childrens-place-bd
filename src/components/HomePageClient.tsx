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
import { Reveal } from "@/components/Reveal";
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
  eyebrowTone: string;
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
    eyebrowTone: "text-[#B33925]",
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
    eyebrowTone: "text-[#116457]",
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
    eyebrowTone: "text-[#1D548C]",
  },
];

const MANUFACTURING_STATS = [
  {
    value: "30+ Yrs",
    label: "Manufacturing Heritage",
    sub: "Established in Bangladesh",
  },
  {
    value: "800K+",
    label: "Monthly Capacity",
    sub: "400,000 sets / month",
  },
  {
    value: "60 / 40",
    label: "Knit & Woven Mix",
    sub: "Specialized in set items",
  },
  {
    value: "66 Lines",
    label: "Factory Scale",
    sub: "22 running · 44 expanding",
  },
  {
    value: "1,239",
    label: "Skilled Workforce",
    sub: "867 female · 372 male",
  },
];

const FACTORY_PILLARS = [
  {
    icon: Scissors,
    title: "In-House Embellishments",
    text: "Metallic & sequin embroidery, pigment, puff, glitter & rubber chest prints, plus our dedicated All-Over Print (AOP) facility.",
  },
  {
    icon: ShieldCheck,
    title: "Needle-Safe & Metal-Checked",
    text: "Stringent needle-safety protocols, 100% metal detection prior to packing, and moisture-controlled garment rooms.",
  },
  {
    icon: Layers,
    title: "ERP, SMV & Lean Planning",
    text: "Integrated ERP, 6-week rolling Line Plan, Critical Path tracking, MOP reports, and Traffic Light System (TLS) on every line.",
  },
  {
    icon: Sun,
    title: "Eco & Worker Welfare",
    text: "Solar power, servo motors, rainwater harvesting, water treatment, free transport, subsidized meals, healthcare & provident fund.",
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
      {/* 1. FULL-WIDTH DYNAMIC CAMPAIGN HERO — High-Contrast Mobile & Desktop Scrim */}
      <section
        aria-label="Children Place Ltd Highlights"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[650px] flex items-center bg-oat overflow-hidden"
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
          {/* Strong WCAG AA scrim on mobile & crisp directional fade on desktop */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-ivory/92 via-ivory/88 to-ivory/96 sm:bg-[linear-gradient(90deg,rgba(250,249,246,0.98)_0%,rgba(250,249,246,0.94)_40%,rgba(250,249,246,0.48)_58%,rgba(250,249,246,0.04)_78%)]"
          />
        </div>

        <div className="relative z-10 container-premium py-12 md:py-20">
          <div key={currentSlide.id} className="max-w-xl animate-fade-up">
            <p
              className={`eyebrow-label mb-4 inline-block rounded-full bg-white/90 backdrop-blur-xs border border-linen/80 px-3.5 py-1.5 shadow-2xs ${currentSlide.eyebrowTone}`}
            >
              {currentSlide.eyebrow}
            </p>
            <h1 className="font-serif text-[2.25rem] sm:text-5xl lg:text-[3.6rem] font-semibold leading-[1.08] tracking-[-0.025em] text-navy">
              {currentSlide.title}
            </h1>
            <p className="mt-5 text-base sm:text-[17px] leading-[1.68] text-navy/85 max-w-lg">
              {currentSlide.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href={currentSlide.ctaHref}
                id="hero-cta-primary"
                className="btn-primary"
              >
                <span>{currentSlide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href={currentSlide.secondaryHref}
                id="hero-cta-secondary"
                className="btn-secondary"
              >
                <span>{currentSlide.secondaryLabel}</span>
              </Link>
            </div>

            {/* Accessible Tap-Friendly Slider Controls (44px+ hit targets) */}
            <div className="mt-9 flex items-center gap-4">
              <div
                className="flex items-center gap-1"
                role="tablist"
                aria-label="Hero slides"
              >
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === slideIndex}
                    aria-label={`Slide ${idx + 1}: ${s.title}`}
                    onClick={() => setSlideIndex(idx)}
                    className="inline-flex items-center justify-center min-h-[44px] px-1.5 cursor-pointer"
                  >
                    <span
                      className={`h-2.5 rounded-full transition-all ${
                        idx === slideIndex
                          ? "w-9 bg-navy"
                          : "w-2.5 bg-navy/30 hover:bg-navy/55"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 ml-1">
                <button
                  type="button"
                  id="hero-prev-slide"
                  onClick={() =>
                    setSlideIndex(
                      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                    )
                  }
                  aria-label="Previous slide"
                  className="w-11 h-11 rounded-full border border-navy/20 bg-white/95 flex items-center justify-center text-navy hover:bg-navy hover:text-white transition-colors shadow-2xs cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  id="hero-next-slide"
                  onClick={() =>
                    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)
                  }
                  aria-label="Next slide"
                  className="w-11 h-11 rounded-full border border-navy/20 bg-white/95 flex items-center justify-center text-navy hover:bg-navy hover:text-white transition-colors shadow-2xs cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MANUFACTURING CAPACITY SNAPSHOT — Neutral Elevated Cards, Single Terracotta Accent */}
      <section aria-label="Factory At a Glance" className="py-10 md:py-14 bg-white border-y border-linen/80">
        <div className="container-premium">
          <Reveal>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {MANUFACTURING_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="card-elevated p-5"
                >
                  <p className="font-serif text-2xl sm:text-[1.85rem] font-semibold tracking-tight text-navy">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-xs font-bold text-terracotta">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-xs text-navy/65">{stat.sub}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. GLOBAL EXPORT CLIENTS MARQUEE */}
      <section aria-label="Global Export Clients" className="py-10 bg-navy text-ivory overflow-hidden">
        <div className="container-premium mb-5 text-center">
          <p className="eyebrow-label text-ochre">
            Trusted Manufacturing Partner for Leading Global Fashion Brands
          </p>
        </div>
        <div className="relative w-full overflow-hidden">
          <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
            {[...buyersMarquee, ...buyersMarquee].map((buyer, index) => (
              <span
                key={`${buyer}-${index}`}
                className="font-serif text-lg sm:text-xl font-medium tracking-wide text-white/90 flex items-center gap-12"
              >
                <span>{buyer}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-ochre/70" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PRODUCT PROGRAMMES BY SEGMENT — Single Terracotta Accent on Neutral Ivory */}
      <section className="section-space bg-ivory">
        <div className="container-premium">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-12">
              <div>
                <p className="eyebrow-label text-terracotta mb-2.5">
                  Specialized in Set Items · Knit &amp; Woven
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy tracking-[-0.02em]">
                  Apparel Manufacturing Programmes
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-terracotta transition-colors"
              >
                <span>View full product portfolio</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/products?category=${cat.slug}`}
                  className="group relative rounded-2xl overflow-hidden bg-oat border border-linen aspect-[3/4] flex flex-col justify-end shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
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
                    className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/45 to-transparent"
                  />
                  <div className="relative z-10 p-6 text-white">
                    <span className="inline-block rounded-full bg-white/95 text-navy px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] mb-3 shadow-2xs">
                      {cat.ageLabel.en}
                    </span>
                    <h3 className="font-serif text-2xl font-semibold text-white tracking-tight">
                      {cat.name.en}
                    </h3>
                    <p className="mt-1.5 text-sm text-white/85 leading-relaxed line-clamp-2">
                      {cat.description.en}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. SIGNATURE GARMENT PORTFOLIO — Single Sage Accent on Crisp White */}
      <section className="section-space bg-white border-y border-linen/80">
        <div className="container-premium">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
              <div>
                <p className="eyebrow-label text-sage mb-2.5">
                  Export Sample Showcase
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy tracking-[-0.02em]">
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
                          : "bg-ivory text-navy/80 border border-linen hover:bg-oat hover:text-navy"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {filteredPortfolio.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link href="/products" className="btn-primary">
                <span>Explore All Garment Styles</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. FACTORY EXCELLENCE & IN-HOUSE CAPABILITIES — Single Sage Accent on Soft Mint */}
      <section className="section-space mint-surface border-b border-linen/80">
        <div className="container-premium">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="eyebrow-label text-sage inline-flex items-center gap-1.5">
                  <Factory className="w-4 h-4" aria-hidden="true" />
                  <span>Our Factory &amp; Infrastructure</span>
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy leading-[1.15] tracking-[-0.02em]">
                  End-to-End Knit &amp; Woven Production Built for Global Buyers
                </h2>
                <p className="text-base sm:text-[17px] leading-[1.68] text-navy/80">
                  Children Place Ltd. combines 100% cotton single jersey,
                  polyester knits, crepe, denim, rayon, and linen sourcing with
                  in-house embroidery, chest printing, and All-Over Print (AOP)
                  infrastructure — delivering cost-competitive, high-compliance
                  manufacturing from sample development to final shipment.
                </p>

                <ul className="space-y-3 pt-1 text-[15px] text-navy font-medium">
                  {[
                    "Annual capacity of 4.0M woven & 5.0M knit sets (expanding to 66 lines / 2,112 machines)",
                    "Full Traffic Light System (TLS), integrated ERP & 6-week rolling Line Plan",
                    "100% metal detection checks before packaging & moisture-controlled rooms",
                  ].map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-5 h-5 text-sage shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3">
                  <Link href="/factory" className="btn-primary">
                    <span>Explore Factory &amp; Compliance</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-linen bg-oat">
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

            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {FACTORY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="card-elevated p-6">
                    <div className="w-10 h-10 rounded-xl bg-sage-soft text-sage flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-navy">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy/75">
                      {pillar.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. WHY BANGLADESH & GLOBAL COMPLIANCE — Single Terracotta Accent on Warm Neutral */}
      <section className="section-space sunlit-surface border-b border-linen/80">
        <div className="container-premium">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <p className="eyebrow-label text-terracotta">
                  Strategic Sourcing Advantage · Bangladesh
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy leading-[1.15] tracking-[-0.02em]">
                  The World&apos;s Second-Largest Garment Exporter — Backed by 30+ Years of Excellence
                </h2>
                <p className="text-base sm:text-[17px] leading-[1.68] text-navy/80">
                  Positioned as a bridge between South and East Asia, Bangladesh
                  combines skilled garment craftsmanship, competitive pricing, and
                  modernized compliance. Children Place Ltd. pairs port-accessible
                  logistics with multi-skilled technical product development teams
                  serving global apparel programmes.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="card-elevated p-5">
                    <Ship className="w-5 h-5 text-terracotta mb-2.5" aria-hidden="true" />
                    <p className="text-sm font-bold text-navy">Port-Accessible Shipping</p>
                    <p className="text-xs text-navy/70 mt-1 leading-relaxed">
                      Streamlined logistics and on-time global deliveries to USA, EU &amp; Japan.
                    </p>
                  </div>
                  <div className="card-elevated p-5">
                    <Users className="w-5 h-5 text-terracotta mb-2.5" aria-hidden="true" />
                    <p className="text-sm font-bold text-navy">Multi-Skilled Teams</p>
                    <p className="text-xs text-navy/70 mt-1 leading-relaxed">
                      Experienced sample makers, merchandisers &amp; industrial engineers.
                    </p>
                  </div>
                  <div className="card-elevated p-5">
                    <HeartHandshake className="w-5 h-5 text-terracotta mb-2.5" aria-hidden="true" />
                    <p className="text-sm font-bold text-navy">Compliant &amp; Competitive</p>
                    <p className="text-xs text-navy/70 mt-1 leading-relaxed">
                      International ethical audits with superior cost competitiveness.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 card-elevated p-7 sm:p-8 space-y-5">
                <p className="eyebrow-label text-terracotta inline-flex items-center gap-1.5">
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <span>Compliance &amp; Certifications</span>
                </p>
                <h3 className="font-serif text-2xl font-semibold text-navy tracking-tight">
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
                <p className="text-xs text-navy/70 leading-relaxed">
                  Includes WRAP, ACCORD on Fire &amp; Building Safety, OEKO-TEX®
                  Standard 100, SMETA/Sedex Ethical Trade Audit, BSCI (on process),
                  and ZDHC Zero Discharge of Hazardous Chemicals alignment.
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta hover:text-navy transition-colors"
                >
                  <span>Read full company profile</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. B2B PARTNERSHIP CTA BANNER */}
      <section className="section-space bg-white">
        <div className="container-premium">
          <Reveal>
            <div className="rounded-2xl bg-navy text-white px-7 py-12 sm:px-14 sm:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-lg">
              <div className="max-w-xl">
                <p className="eyebrow-label text-ochre mb-2.5">
                  OEM / ODM Export Partnerships
                </p>
                <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-white tracking-tight leading-tight">
                  Partner With Children Place Ltd. for Your Next Apparel Programme
                </h2>
                <p className="mt-3 text-base text-white/85 leading-relaxed">
                  Connect directly with our leadership &amp; merchandising desk for
                  fabric swatches, sample development, capacity booking, or factory
                  audit visits in Bangladesh.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-white text-navy px-7 py-3.5 text-sm font-semibold hover:bg-oat transition-all hover:-translate-y-0.5"
                >
                  Contact Export Desk
                </Link>
                <Link
                  href="/factory"
                  className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 text-white px-7 py-3.5 text-sm font-semibold hover:bg-white/20 transition-all hover:-translate-y-0.5"
                >
                  Factory Profile
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
