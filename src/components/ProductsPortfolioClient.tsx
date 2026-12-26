"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, RotateCcw, ArrowRight, CheckCircle2 } from "lucide-react";
import type { AgeBracket, Product } from "@/types/store";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";

interface ProductsPortfolioClientProps {
  products: Product[];
}

const CATEGORY_TABS = [
  { id: "all", label: "All Programmes" },
  { id: "baby", label: "Baby & Infant (0–2Y)" },
  { id: "boys", label: "Boys' Wear" },
  { id: "girls", label: "Girls' Wear" },
  { id: "accessories", label: "Accessories & Gift Sets" },
];

const AGE_FILTERS: { id: AgeBracket; label: string }[] = [
  { id: "0-2Y", label: "0–2 Years" },
  { id: "2-5Y", label: "2–5 Years" },
  { id: "6-9Y", label: "6–9 Years" },
  { id: "10-14Y", label: "10–14 Years" },
];

const FULL_CAPABILITIES_LIST = [
  "Kid's Fashion Programme (T-Shirt, Pant, Legging, Shortall, S&P, Romper, Panty, Dress Sets)",
  "Boys' & Girls' Coordinated 2-Piece & 3-Piece Knit/Woven Set Items",
  "Winter Outerwear: Quilted Puffer Coats, Sherpa Hooded Parkas & Denim Jackets",
  "School Wear, Tartan Pleated Dresses, Collared Shirts & Corporate Uniforms",
  "Men's & Ladies' Woven Shirts, Skirts, Pants, Padded Jackets & Denim Jackets",
  "In-House Metallic/Sequin Embroidery, Pigment/Puff/Glitter Chest Prints & AOP",
];

export function ProductsPortfolioClient({
  products,
}: ProductsPortfolioClientProps) {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category") ?? "all";

  const [category, setCategory] = useState<string>(
    CATEGORY_TABS.some((c) => c.id === initialCat) ? initialCat : "all"
  );
  const [selectedAge, setSelectedAge] = useState<AgeBracket | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (selectedAge !== "all" && !p.ageGroups.includes(selectedAge)) return false;
      if (q) {
        const hay = `${p.name.en} ${p.sku} ${p.fabric.en} ${p.shortDescription.en}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [products, category, selectedAge, query]);

  return (
    <div className="bg-ivory min-h-screen">
      {/* Header & Filter Bar */}
      <section className="bg-white border-b border-linen/80 py-12 md:py-16">
        <div className="container-premium">
          <div className="max-w-3xl">
            <p className="eyebrow-label text-terracotta mb-2.5">
              Export Product Portfolio · OEM &amp; ODM
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-navy tracking-[-0.025em] leading-[1.1]">
              Knit &amp; Woven Garment Programmes
            </h1>
            <p className="mt-4 text-base sm:text-[17px] text-navy/80 leading-[1.68]">
              Specialized in children&apos;s set items, newborn essentials,
              outerwear, and schoolwear across 60% knit and 40% woven production
              lines. All styles are customizable for private-label retail
              programmes with custom fabrics, colorways, embroidery, and prints.
            </p>
          </div>

          {/* Filter Toolbar */}
          <div className="mt-9 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Product categories"
            >
              {CATEGORY_TABS.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(tab.id)}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-navy text-white shadow-xs"
                        : "bg-ivory border border-linen text-navy/80 hover:bg-oat hover:text-navy"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="w-4 h-4 text-navy/50 absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search style, SKU, or fabric..."
                aria-label="Search product portfolio"
                className="w-full rounded-full border border-linen bg-ivory pl-10 pr-4 py-2.5 text-sm text-navy placeholder:text-navy/45 focus:bg-white focus:border-navy transition-colors"
              />
            </div>
          </div>

          {/* Age Grading Filter Pills */}
          <div className="mt-4 pt-4 border-t border-linen/60 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-navy/60 mr-1">
              Age Grading:
            </span>
            <button
              type="button"
              onClick={() => setSelectedAge("all")}
              aria-pressed={selectedAge === "all"}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                selectedAge === "all"
                  ? "bg-terracotta text-white shadow-2xs"
                  : "bg-white border border-linen text-navy/80 hover:bg-oat"
              }`}
            >
              All Ages (0–14Y)
            </button>
            {AGE_FILTERS.map((age) => (
              <button
                key={age.id}
                type="button"
                onClick={() => setSelectedAge(age.id)}
                aria-pressed={selectedAge === age.id}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  selectedAge === age.id
                    ? "bg-terracotta text-white shadow-2xs"
                    : "bg-white border border-linen text-navy/80 hover:bg-oat"
                }`}
              >
                {age.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="container-premium section-space">
        <div className="flex items-center justify-between mb-8 text-sm text-navy/75">
          <p>
            Displaying <span className="font-bold text-navy">{filtered.length}</span>{" "}
            export style samples
          </p>
          {(category !== "all" || selectedAge !== "all" || query) && (
            <button
              type="button"
              onClick={() => {
                setCategory("all");
                setSelectedAge("all");
                setQuery("");
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-terracotta hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="card-elevated p-12 text-center">
            <p className="font-serif text-2xl font-semibold text-navy">
              No sample styles match your filter
            </p>
            <p className="mt-2.5 text-base text-navy/70 max-w-lg mx-auto">
              We manufacture custom private-label garments to buyer tech packs.
              Contact our merchandising desk to discuss custom development.
            </p>
            <Link href="/contact" className="btn-primary mt-7">
              <span>Request Custom Development</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Complete Manufacturing Scope */}
      <section className="section-space bg-white border-t border-linen/80">
        <div className="container-premium">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <p className="eyebrow-label text-sage">
                  Complete Manufacturing Scope
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy tracking-[-0.02em] leading-tight">
                  Full Product Range Beyond Our Highlighted Samples
                </h2>
                <p className="text-base text-navy/80 leading-[1.68]">
                  Our multi-skilled product development and sample-making teams work
                  across local and imported fabrics — including 100% cotton single
                  jersey, polyester knits, yummy, gauge, crepe, denim, rayon, and
                  linen.
                </p>
                <ul className="space-y-3 pt-1">
                  {FULL_CAPABILITIES_LIST.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[15px] text-navy">
                      <CheckCircle2
                        className="w-5 h-5 text-sage shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 rounded-2xl sunlit-surface border border-linen p-7 sm:p-9 space-y-4 shadow-xs">
                <p className="eyebrow-label text-terracotta">
                  Private Label &amp; Sampling
                </p>
                <h3 className="font-serif text-2xl font-semibold text-navy tracking-tight">
                  Need Custom Tech-Pack Sampling or FOB Quotes?
                </h3>
                <p className="text-sm sm:text-base text-navy/80 leading-relaxed">
                  Share your target quantity, fabric composition, and seasonal
                  delivery window. Our merchandising team provides rapid sample
                  turnaround and transparent SMV-based costing.
                </p>
                <div className="pt-2">
                  <Link href="/contact" className="btn-primary">
                    <span>Request FOB Quote / Sample</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
