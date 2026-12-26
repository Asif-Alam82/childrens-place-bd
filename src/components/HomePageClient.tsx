"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  RefreshCw,
  Truck,
  CheckCircle2,
  Star,
  Award,
  Sun,
  HeartHandshake,
  Scissors,
} from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { categories, products, reviews, siteConfig } from "@/lib/data";
import { assetPath } from "@/lib/format";

type TabFilter = "all" | "baby" | "boys" | "girls" | "accessories" | "sale";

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
    id: "main-campaign",
    eyebrow: "Spring / Summer Edit • Crafted Since 1993",
    title: "Timeless Kidswear, Tailored in Pure Cotton",
    subtitle:
      "Play-ready silhouettes in 100% combed cotton, needle-safe finishing, and skin-gentle pastel dyes — crafted in our own compliant atelier for ages 0 to 14.",
    ctaLabel: "Shop New Arrivals",
    ctaHref: "/shop/new-arrivals",
    secondaryLabel: "Explore All",
    secondaryHref: "/shop",
    image: assetPath("/images/banners/hero-kidswear.jpg"),
    imageAlt:
      "Three joyful children wearing Children Place Ltd cotton shirts, floral dresses, and knit rompers on a sunlit veranda",
    imagePosition: "object-[72%_center] lg:object-right",
    ctaStyle: "bg-navy hover:bg-navy-deep text-white",
    eyebrowStyle: "text-terracotta",
  },
  {
    id: "big-kids-editorial",
    eyebrow: "Everyday Pastel Edit • Ages 6 – 14",
    title: "Effortless Style for Growing Adventurers",
    subtitle:
      "Breezy linen-cotton overshirts, tiered pastel cotton dresses, and soft washed denim designed for comfort from school days to weekend strolls.",
    ctaLabel: "Shop Ages 6 – 14",
    ctaHref: "/shop?age=6-9Y",
    secondaryLabel: "View Size Guide",
    secondaryHref: "/size-guide",
    image: assetPath("/images/banners/lifestyle-editorial-play.jpg"),
    imageAlt:
      "Two smiling children walking in a sunlit garden wearing a pastel sky-blue overshirt and a blush tiered cotton dress",
    imagePosition: "object-center",
    ctaStyle: "bg-terracotta hover:bg-terracotta-dark text-white",
    eyebrowStyle: "text-sky",
  },
  {
    id: "eid-festive",
    eyebrow: "The Eid & Festive Edit",
    title: "Celebrations Wrapped in Breathable Grace",
    subtitle:
      "In-house embroidered cotton frocks and handloom-weave ivory panjabis lined with airy voile — made for comfort from morning prayers to evening dawat.",
    ctaLabel: "Shop Festive Edit",
    ctaHref: "/shop?collection=eid-festive",
    secondaryLabel: "Our Craft Story",
    secondaryHref: "/about",
    image: assetPath("/images/banners/eid-festive.jpg"),
    imageAlt:
      "Smiling children in sage embroidered cotton frock and ivory panjabi in a sunlit courtyard",
    imagePosition: "object-[65%_center] lg:object-right",
    ctaStyle: "bg-sage hover:bg-[#178373] text-white",
    eyebrowStyle: "text-sage",
  },
];

// Exact 4 international Shop-by-Age brackets: 0–2, 2–5, 6–9, 10–14 Years
const SHOP_BY_AGE = [
  {
    age: "0–2 Years",
    label: "Baby & Newborn",
    detail: "Soft organic cotton & easy snaps",
    href: "/shop?age=0-2Y",
    bg: "bg-[#EAF7F4] hover:bg-[#DCEFE9]",
    border: "border-[#CBE8E1]",
    tag: "text-[#156F62]",
  },
  {
    age: "2–5 Years",
    label: "Toddler & Preschool",
    detail: "Play-ready sets & durable knits",
    href: "/shop?age=2-5Y",
    bg: "bg-[#FFF5E6] hover:bg-[#FDEBD0]",
    border: "border-[#F7DFB5]",
    tag: "text-[#A86B0A]",
  },
  {
    age: "6–9 Years",
    label: "Little Kids",
    detail: "Crisp shirts, frocks & school staples",
    href: "/shop?age=6-9Y",
    bg: "bg-[#EDF5FD] hover:bg-[#DCEBFA]",
    border: "border-[#C9E1F8]",
    tag: "text-[#24639E]",
  },
  {
    age: "10–14 Years",
    label: "Big Kids & Junior",
    detail: "Modern relaxed layers & denim",
    href: "/shop?age=10-14Y",
    bg: "bg-[#FDF0F3] hover:bg-[#FADFE6]",
    border: "border-[#F4C8D4]",
    tag: "text-[#B83B5E]",
  },
];

const CATEGORY_PILLS: Record<string, string> = {
  baby: "bg-[#E6F7F4] text-[#146B5E]",
  boys: "bg-[#EDF5FD] text-[#1F5C99]",
  girls: "bg-[#FDF0F3] text-[#B83B5E]",
  accessories: "bg-[#FFF5E6] text-[#9E6208]",
};

const CRAFT_PILLARS = [
  {
    icon: Scissors,
    title: "In-House Embellishments",
    text: "Metallic & sequin embroidery, pigment, puff, glitter & rubber chest prints, plus our dedicated All-Over Print (AOP) unit.",
    color: "bg-[#FFF0ED] text-terracotta",
  },
  {
    icon: ShieldCheck,
    title: "100% Needle & Metal Safety",
    text: "Stringent needle-safety protocols, full metal detection before packing, and moisture-controlled garment rooms.",
    color: "bg-[#E6F7F4] text-sage",
  },
  {
    icon: Sun,
    title: "Solar & Eco Stewardship",
    text: "Solar energy, servo motors, full LED factory lighting, rainwater harvesting, and responsible water treatment.",
    color: "bg-[#FFF5E6] text-[#B87D0E]",
  },
  {
    icon: HeartHandshake,
    title: "Ethical Compliant Atelier",
    text: "1,239 artisans supported with subsidized meals, free transport, on-site medical care, fire safety & provident fund.",
    color: "bg-[#EDF5FD] text-sky",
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

  const filteredArrivals = useMemo(() => {
    if (activeTab === "all") return products.slice(0, 8);
    if (activeTab === "sale") return products.filter((p) => p.salePrice !== null);
    if (activeTab === "accessories") {
      return products.filter((p) => p.productType === "accessories");
    }
    return products.filter((p) => p.category === activeTab);
  }, [activeTab]);

  const tabs: { id: TabFilter; label: string }[] = [
    { id: "all", label: "Featured" },
    { id: "baby", label: "Baby" },
    { id: "boys", label: "Boys" },
    { id: "girls", label: "Girls" },
    { id: "accessories", label: "Accessories" },
    { id: "sale", label: "Sale" },
  ];

  const trustIcons = [Sparkles, ShieldCheck, RefreshCw, Truck];
  const trustBgs = [
    "bg-[#FFF0ED] text-terracotta",
    "bg-[#E6F7F4] text-sage",
    "bg-[#EDF5FD] text-sky",
    "bg-[#FFF5E6] text-[#B87D0E]",
  ];

  const buyersMarquee = [
    ...siteConfig.brandStoryTeaser.globalBuyers,
    "Jichodo",
    "Morini",
    "Nishimatsuya",
    "Real Love",
    "G&W Industries",
  ];

  return (
    <div className="w-full overflow-x-clip">
      {/* 1. FULL-WIDTH INTERNATIONAL EDITORIAL HERO BANNER */}
      <section
        aria-label="Featured Campaigns"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative w-full min-h-[560px] sm:min-h-[630px] lg:min-h-[680px] flex items-center bg-oat overflow-hidden"
      >
        {/* Edge-to-Edge Crossfade Photography */}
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
            className="absolute inset-0 bg-gradient-to-t from-ivory/95 via-ivory/65 to-ivory/15 sm:bg-[linear-gradient(90deg,rgba(255,253,249,0.95)_0%,rgba(255,253,249,0.86)_35%,rgba(255,253,249,0.28)_55%,rgba(255,253,249,0)_74%)]"
          />
        </div>

        {/* Hero Copy */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div key={currentSlide.id} className="max-w-xl animate-fade-up">
            <p
              className={`text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] mb-4 ${currentSlide.eyebrowStyle}`}
            >
              {currentSlide.eyebrow}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.65rem] font-medium leading-[1.08] tracking-[-0.02em] text-navy">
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

            {/* Slide Controls */}
            <div className="mt-10 flex items-center gap-4">
              <div className="flex items-center gap-2" role="tablist" aria-label="Campaign slides">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === slideIndex}
                    aria-label={`View slide ${idx + 1}: ${s.title}`}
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
                  aria-label="Previous campaign slide"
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
                  aria-label="Next campaign slide"
                  className="w-8 h-8 rounded-full border border-navy/20 bg-white/85 flex items-center justify-center text-navy hover:bg-navy hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SHOP BY AGE (Soft Pastel International Cards: 0–2, 2–5, 6–9, 10–14 Years) */}
      <section aria-label="Shop by Age" className="py-12 sm:py-16 bg-white border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-navy/50 mb-1.5">
                Designed for Every Milestone
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy">
                Shop by Age
              </h2>
            </div>
            <Link
              href="/size-guide"
              className="text-xs sm:text-sm font-semibold text-navy/75 hover:text-terracotta transition-colors inline-flex items-center gap-1"
            >
              <span>Check height &amp; size guide</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {SHOP_BY_AGE.map((item) => (
              <Link
                key={item.age}
                href={item.href}
                className={`group rounded-2xl border p-5 sm:p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm ${item.bg} ${item.border}`}
              >
                <span className={`text-xs font-bold uppercase tracking-[0.12em] ${item.tag}`}>
                  {item.label}
                </span>
                <p className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-navy mt-1.5">
                  {item.age}
                </p>
                <p className="text-xs text-navy/70 mt-1.5 leading-relaxed">
                  {item.detail}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-navy group-hover:text-terracotta transition-colors">
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CURATED CATEGORIES (Baby, Boys, Girls, Accessories) */}
      <section className="py-16 sm:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta mb-2">
                Kids Wear Under One Roof
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy tracking-tight">
                Explore the Collections
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-terracotta transition-colors"
            >
              <span>Shop all styles</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/shop/${cat.slug}`}
                id={`category-card-${cat.slug}`}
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
                  className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/30 to-transparent"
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

      {/* 4. MODERN NEW ARRIVALS & SIGNATURES GRID */}
      <section className="py-16 sm:py-24 bg-white border-y border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-sage mb-2">
                Just Landed
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy tracking-tight">
                New Arrivals &amp; Everyday Favorites
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter featured arrivals"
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

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-7">
            {filteredArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full border border-navy bg-transparent px-8 py-3.5 text-sm font-bold text-navy hover:bg-navy hover:text-white transition-colors"
            >
              <span>View Full Collection</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. LARGE LIFESTYLE SEASONAL CAMPAIGNS (Zara / Next Kids Editorial Split) */}
      <section className="py-16 sm:py-24 sunlit-surface border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-24">
          {/* Campaign A: Eid & Festive Edit */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden shadow-lg bg-oat">
                <Image
                  src={siteConfig.eidSpotlight.image}
                  alt={siteConfig.eidSpotlight.imageAlt.en}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <span className="absolute top-4 left-4 rounded-full bg-white/95 text-navy px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider shadow-xs">
                  Seasonal Campaign
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta">
                {siteConfig.eidSpotlight.eyebrow.en}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy leading-tight">
                {siteConfig.eidSpotlight.title.en}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-navy/80">
                {siteConfig.eidSpotlight.description.en}
              </p>
              <ul className="space-y-2.5 pt-1">
                {siteConfig.eidSpotlight.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 text-sm font-medium text-navy">
                    <CheckCircle2 className="w-4 h-4 text-sage shrink-0" aria-hidden="true" />
                    <span>{item.en}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3">
                <Link
                  href={siteConfig.eidSpotlight.href}
                  className="inline-flex items-center gap-2 rounded-full bg-navy px-8 py-3.5 text-sm font-bold text-white hover:bg-terracotta transition-colors shadow-sm"
                >
                  <span>{siteConfig.eidSpotlight.cta.en}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Campaign B: Big Kids & Pastel Everyday Play */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky">
                Everyday Editorial • Ages 6 – 14
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy leading-tight">
                Soft Pastels Built for Bright Days
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-navy/80">
                Relaxed silhouettes, breathable linen-cotton weaves, and easy-care
                knits designed to move effortlessly with curious minds — finished
                with zero scratchy tags and gentle pre-washed softness.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/shop/clothing"
                  className="inline-flex items-center gap-2 rounded-full bg-terracotta px-7 py-3.5 text-sm font-bold text-white hover:bg-terracotta-dark transition-colors shadow-xs"
                >
                  <span>Shop Clothing</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/shop/accessories"
                  className="inline-flex items-center gap-2 rounded-full border border-navy/25 bg-white px-7 py-3.5 text-sm font-semibold text-navy hover:border-navy transition-colors"
                >
                  <span>Shop Accessories</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden shadow-lg bg-oat">
                <Image
                  src={assetPath("/images/banners/lifestyle-editorial-play.jpg")}
                  alt="Children walking cheerfully in soft sky-blue overshirt and blush tiered cotton dress in a sunlit garden"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CHILDREN PLACE LTD. HERITAGE, CRAFT & COMPLIANCE */}
      <section className="py-16 sm:py-24 mint-surface border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-sage mb-2">
                  Our Story • Est. {siteConfig.brand.foundedYear}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy leading-tight">
                  {siteConfig.brandStoryTeaser.title.en}
                </h2>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-navy/80">
                {siteConfig.brandStoryTeaser.body.en}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { value: "30+", label: "Years of Craft", accent: "text-terracotta" },
                  { value: "1,239", label: "Skilled Artisans", accent: "text-sky" },
                  { value: "800K+", label: "Monthly Pcs", accent: "text-sage" },
                  { value: "60/40", label: "Knit & Woven", accent: "text-[#B87D0E]" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-white border border-linen p-4 shadow-2xs"
                  >
                    <p className={`font-serif text-2xl font-semibold ${stat.accent}`}>
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[11px] font-semibold text-navy/65">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-navy/60 mb-3 inline-flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-sage" aria-hidden="true" />
                  <span>International Compliance &amp; Safety Standards</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {siteConfig.brandStoryTeaser.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="rounded-full border border-sage/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-navy shadow-2xs"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3 text-sm font-bold text-white hover:bg-sage transition-colors"
                >
                  <span>{siteConfig.brandStoryTeaser.cta.en}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lg bg-oat">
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
            {CRAFT_PILLARS.map((pillar) => {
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

      {/* 7. GLOBAL CLIENTS MARQUEE */}
      <section aria-label="Global Export Clients" className="py-10 bg-navy text-ivory overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-ochre">
            Manufacturing Heritage Trusted by International Fashion Retailers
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

      {/* 8. QUALITY PROMISES STRIP */}
      <section aria-label="Our Quality Promises" className="bg-white border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.trustBadges.map((badge, idx) => {
              const Icon = trustIcons[idx] ?? Sparkles;
              return (
                <div key={badge.id} className="flex items-start gap-4">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                      trustBgs[idx % trustBgs.length]
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-navy">{badge.title.en}</h2>
                    <p className="mt-1 text-xs leading-relaxed text-navy/65">
                      {badge.description.en}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. PARENT REVIEWS */}
      <section className="py-16 sm:py-24 bg-ivory border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-berry mb-2">
              Family Stories
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy">
              Loved by Parents Across Bangladesh
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {reviews.map((rev) => (
              <article
                key={rev.id}
                className="flex flex-col justify-between rounded-2xl bg-white border border-linen p-7 shadow-2xs"
              >
                <div>
                  <div className="flex items-center gap-1 mb-4" aria-label={`${rev.rating} out of 5 stars`}>
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-ochre text-ochre" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-navy/85">
                    “{rev.quote.en}”
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-linen">
                  <p className="font-serif font-semibold text-navy text-base">
                    {rev.author.en}
                  </p>
                  <p className="text-xs text-navy/60 mt-0.5">
                    {rev.childAge.en} • {rev.location.en}
                  </p>
                  <p className="text-[11px] font-semibold text-sage mt-2">
                    Verified purchase: {rev.productPurchased.en}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. EDITORIAL COMMUNITY INVITATION */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-navy via-[#20426E] to-[#1D6B63] text-white px-7 py-11 sm:px-14 sm:py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-lg">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-ochre mb-2">
                @childrenplacebd
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-white">
                Follow Our Seasonal Drops &amp; Styling Stories
              </h2>
              <p className="mt-2.5 text-sm text-white/85 leading-relaxed">
                Join families across Bangladesh on Instagram and Facebook for
                new seasonal lookbooks, festive releases, and direct factory
                exclusives.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={siteConfig.brand.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white text-navy px-6 py-3 text-sm font-bold hover:bg-oat transition-colors"
              >
                Instagram
              </a>
              <a
                href={siteConfig.brand.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/30 bg-white/10 text-white px-6 py-3 text-sm font-bold hover:bg-white/20 transition-colors"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
