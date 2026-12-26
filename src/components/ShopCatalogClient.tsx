"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  SlidersHorizontal,
  X,
  Search,
  ChevronRight,
  RotateCcw,
} from "lucide-react";
import type { AgeBracket, GenderTag, Product } from "@/types/store";
import { ProductCard } from "@/components/ProductCard";
import { formatBDT } from "@/lib/format";

interface ShopCatalogClientProps {
  title: string;
  subtitle: string;
  eyebrow: string;
  initialProducts: Product[];
  activeRouteCategory?: string;
}

type SortKey = "newest" | "price-asc" | "price-desc" | "featured";

const AGE_OPTIONS: { value: AgeBracket; label: string }[] = [
  { value: "0-2Y", label: "0–2 Years" },
  { value: "2-5Y", label: "2–5 Years" },
  { value: "6-9Y", label: "6–9 Years" },
  { value: "10-14Y", label: "10–14 Years" },
];

const GENDER_OPTIONS: GenderTag[] = ["Baby", "Boys", "Girls", "Unisex"];

const PRICE_PRESETS = [
  { id: "all", label: "All Prices", min: 0, max: 5000 },
  { id: "under-1200", label: "Under ৳1,200", min: 0, max: 1200 },
  { id: "1200-1800", label: "৳1,200 – ৳1,800", min: 1200, max: 1800 },
  { id: "over-1800", label: "Above ৳1,800", min: 1800, max: 5000 },
];

export function ShopCatalogClient({
  title,
  subtitle,
  eyebrow,
  initialProducts,
  activeRouteCategory,
}: ShopCatalogClientProps) {
  const searchParams = useSearchParams();
  const initialAgeParam = searchParams.get("age") as AgeBracket | null;
  const initialCollectionParam = searchParams.get("collection");

  const [selectedAges, setSelectedAges] = useState<AgeBracket[]>(
    initialAgeParam && ["0-2Y", "2-5Y", "6-9Y", "10-14Y"].includes(initialAgeParam)
      ? [initialAgeParam]
      : []
  );
  const [selectedGenders, setSelectedGenders] = useState<GenderTag[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [pricePreset, setPricePreset] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<number>(2500);
  const [collectionFilter, setCollectionFilter] = useState<string | null>(
    initialCollectionParam
  );
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortKey>("newest");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);

  // Derive unique sizes and colors from the dataset
  const availableSizes = useMemo(() => {
    const order = [
      "0-3M", "3-6M", "0-6M", "6-12M", "12-18M", "18-24M", "12-24M",
      "2-3Y", "2-5Y", "4-5Y", "6-7Y", "6-9Y", "8-9Y", "10-12Y", "13-14Y",
    ];
    const set = new Set<string>();
    initialProducts.forEach((p) => p.sizes.forEach((s) => set.add(s)));
    return Array.from(set).sort((a, b) => {
      const ia = order.indexOf(a);
      const ib = order.indexOf(b);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
  }, [initialProducts]);

  const availableColors = useMemo(() => {
    const map = new Map<string, string>();
    initialProducts.forEach((p) =>
      p.colors.forEach((c) => {
        if (!map.has(c.name)) map.set(c.name, c.hex);
      })
    );
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, [initialProducts]);

  const toggleItem = <T,>(list: T[], value: T, setter: (next: T[]) => void) => {
    setter(
      list.includes(value) ? list.filter((i) => i !== value) : [...list, value]
    );
  };

  const clearAllFilters = () => {
    setSelectedAges([]);
    setSelectedGenders([]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setPricePreset("all");
    setMaxPrice(2500);
    setCollectionFilter(null);
    setSearchQuery("");
  };

  const activeFilterCount =
    selectedAges.length +
    selectedGenders.length +
    selectedSizes.length +
    selectedColors.length +
    (pricePreset !== "all" ? 1 : 0) +
    (maxPrice < 2500 ? 1 : 0) +
    (collectionFilter ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const filteredProducts = useMemo(() => {
    const presetObj = PRICE_PRESETS.find((p) => p.id === pricePreset) ?? PRICE_PRESETS[0];
    const q = searchQuery.trim().toLowerCase();

    const list = initialProducts.filter((product) => {
      const effectivePrice = product.salePrice ?? product.price;

      if (collectionFilter && !product.collections.includes(collectionFilter)) {
        return false;
      }
      if (
        selectedAges.length > 0 &&
        !selectedAges.some((age) => product.ageGroups.includes(age))
      ) {
        return false;
      }
      if (
        selectedGenders.length > 0 &&
        !selectedGenders.includes(product.gender)
      ) {
        return false;
      }
      if (
        selectedSizes.length > 0 &&
        !selectedSizes.some((sz) => product.sizes.includes(sz))
      ) {
        return false;
      }
      if (
        selectedColors.length > 0 &&
        !selectedColors.some((col) =>
          product.colors.some((pc) => pc.name === col)
        )
      ) {
        return false;
      }
      if (effectivePrice < presetObj.min || effectivePrice > presetObj.max) {
        return false;
      }
      if (effectivePrice > maxPrice) {
        return false;
      }
      if (q) {
        const hay = `${product.name.en} ${product.shortDescription.en} ${product.fabric.en} ${product.sku}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const pa = a.salePrice ?? a.price;
      const pb = b.salePrice ?? b.price;
      if (sortBy === "price-asc") return pa - pb;
      if (sortBy === "price-desc") return pb - pa;
      if (sortBy === "featured") return Number(b.featured) - Number(a.featured);
      return b.createdAt.localeCompare(a.createdAt);
    });
  }, [
    initialProducts,
    collectionFilter,
    selectedAges,
    selectedGenders,
    selectedSizes,
    selectedColors,
    pricePreset,
    maxPrice,
    searchQuery,
    sortBy,
  ]);

  const quickNavLinks = [
    { href: "/shop", label: "All", key: "all" },
    { href: "/shop/new-arrivals", label: "New Arrivals", key: "new-arrivals" },
    { href: "/shop/baby", label: "Baby", key: "baby" },
    { href: "/shop/boys", label: "Boys", key: "boys" },
    { href: "/shop/girls", label: "Girls", key: "girls" },
    { href: "/shop/clothing", label: "Clothing", key: "clothing" },
    { href: "/shop/accessories", label: "Accessories", key: "accessories" },
    { href: "/shop/sale", label: "Sale", key: "sale" },
  ];

  const FilterControls = (
    <div className="space-y-7">
      {/* Search inside collection */}
      <div>
        <label
          htmlFor="shop-search-input"
          className="block text-xs font-bold uppercase tracking-[0.14em] text-navy mb-2.5"
        >
          Search Styles
        </label>
        <div className="relative">
          <Search
            className="w-4 h-4 text-navy/45 absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            id="shop-search-input"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cotton, frock, panjabi..."
            className="w-full rounded-xl border border-linen bg-ivory pl-10 pr-3 py-2.5 text-sm text-navy placeholder:text-navy/40 focus:border-navy focus:bg-white"
          />
        </div>
      </div>

      {/* Age Filter */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-navy mb-3">
          Age Group
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {AGE_OPTIONS.map((opt) => {
            const active = selectedAges.includes(opt.value);
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => toggleItem(selectedAges, opt.value, setSelectedAges)}
                aria-pressed={active}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-navy text-white border-navy"
                    : "bg-white text-navy/80 border-linen hover:bg-oat"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Gender / Department Filter */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-navy mb-3">
          Gender / Department
        </h3>
        <div className="flex flex-wrap gap-2">
          {GENDER_OPTIONS.map((g) => {
            const active = selectedGenders.includes(g);
            return (
              <button
                key={g}
                type="button"
                onClick={() => toggleItem(selectedGenders, g, setSelectedGenders)}
                aria-pressed={active}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-terracotta text-white border-terracotta"
                    : "bg-white text-navy/80 border-linen hover:bg-oat"
                }`}
              >
                {g}
              </button>
            );
          })}
        </div>
      </div>

      {/* Size Filter */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-navy">
            Size
          </h3>
          <Link
            href="/size-guide"
            className="text-[11px] font-semibold text-terracotta hover:underline"
          >
            Size Guide
          </Link>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {availableSizes.map((sz) => {
            const active = selectedSizes.includes(sz);
            return (
              <button
                key={sz}
                type="button"
                onClick={() => toggleItem(selectedSizes, sz, setSelectedSizes)}
                aria-pressed={active}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-navy text-white border-navy"
                    : "bg-white text-navy/80 border-linen hover:bg-oat"
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Filter */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-navy mb-3">
          Color
        </h3>
        <div className="flex flex-wrap gap-2">
          {availableColors.map((col) => {
            const active = selectedColors.includes(col.name);
            return (
              <button
                key={col.name}
                type="button"
                onClick={() => toggleItem(selectedColors, col.name, setSelectedColors)}
                aria-pressed={active}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? "border-navy bg-oat text-navy font-semibold"
                    : "border-linen bg-white text-navy/75 hover:border-navy/40"
                }`}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-navy/20 shrink-0"
                  style={{ backgroundColor: col.hex }}
                />
                <span>{col.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range (BDT ৳) */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-navy">
            Price Range (৳)
          </h3>
          <span className="text-xs font-bold text-terracotta">
            Up to {formatBDT(maxPrice, "en")}
          </span>
        </div>

        <input
          id="shop-max-price-slider"
          type="range"
          min={900}
          max={2500}
          step={100}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Maximum price in Bangladeshi Taka"
          className="w-full accent-navy cursor-pointer mb-3"
        />

        <div className="grid grid-cols-2 gap-1.5">
          {PRICE_PRESETS.map((preset) => {
            const active = pricePreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setPricePreset(preset.id)}
                className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-sage text-white border-sage"
                    : "bg-white text-navy/75 border-linen hover:bg-oat"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-linen bg-oat py-2.5 text-xs font-bold text-navy hover:bg-linen transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset All Filters ({activeFilterCount})</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="bg-ivory min-h-screen">
      {/* Editorial Header Band */}
      <section className="bg-white border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-navy/60 mb-4">
            <Link href="/" className="hover:text-navy transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <Link href="/shop" className="hover:text-navy transition-colors">
              Shop
            </Link>
            {activeRouteCategory && activeRouteCategory !== "all" && (
              <>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="text-navy font-semibold">{title}</span>
              </>
            )}
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta mb-2">
                {eyebrow}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-medium text-navy tracking-tight">
                {title}
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-navy/70 leading-relaxed">
                {subtitle}
              </p>
            </div>
          </div>

          {/* Horizontal Category Quick-Pills */}
          <div className="mt-7 flex items-center gap-2 overflow-x-auto pb-1">
            {quickNavLinks.map((item) => {
              const isCurrent =
                (activeRouteCategory ?? "all") === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    isCurrent
                      ? "bg-navy text-white"
                      : "bg-ivory border border-linen text-navy/80 hover:bg-oat"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content: Sticky Filter Sidebar + Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Toolbar: Result Count, Mobile Filter Button, Sort Dropdown */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-7 pb-4 border-b border-linen">
          <div className="flex items-center gap-3">
            <button
              type="button"
              id="mobile-filter-open"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 rounded-full border border-linen bg-white px-4 py-2 text-xs font-bold text-navy shadow-2xs"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
              </span>
            </button>

            <p className="text-sm text-navy/70">
              Showing{" "}
              <span className="font-bold text-navy">{filteredProducts.length}</span>{" "}
              {filteredProducts.length === 1 ? "style" : "styles"}
              {collectionFilter === "eid-festive" && (
                <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-[#FFF3D6] text-[#8F5B05] px-2.5 py-0.5 text-xs font-semibold">
                  Eid &amp; Festive Edit
                  <button
                    type="button"
                    onClick={() => setCollectionFilter(null)}
                    aria-label="Clear Eid Edit filter"
                    className="hover:text-navy cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <label
              htmlFor="shop-sort-select"
              className="text-xs font-semibold text-navy/65"
            >
              Sort by:
            </label>
            <select
              id="shop-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="rounded-xl border border-linen bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-navy cursor-pointer"
            >
              <option value="newest">Newest Arrivals</option>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High (৳)</option>
              <option value="price-desc">Price: High to Low (৳)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Desktop Sticky Sidebar */}
          <aside
            aria-label="Product Filters"
            className="hidden lg:block lg:col-span-3"
          >
            <div className="sticky top-28 rounded-2xl bg-white border border-linen p-6 shadow-2xs">
              {FilterControls}
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="rounded-3xl bg-white border border-linen p-12 text-center">
                <p className="font-serif text-2xl font-medium text-navy">
                  No styles match your selected filters
                </p>
                <p className="mt-2 text-sm text-navy/65 max-w-md mx-auto">
                  Try widening the price range or clearing a few filter selections to
                  explore more of our 100% cotton collection.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-bold text-white hover:bg-terracotta transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Reset All Filters</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Slide-Over Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
          className="fixed inset-0 z-50 lg:hidden flex"
        >
          <div
            className="fixed inset-0 bg-navy-deep/45 backdrop-blur-xs"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative ml-auto w-full max-w-sm bg-white h-full overflow-y-auto p-6 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-linen">
              <h2 className="font-serif text-xl font-semibold text-navy">
                Filter Collection
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="p-2 rounded-full hover:bg-oat text-navy"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1">{FilterControls}</div>
            <div className="pt-5 mt-6 border-t border-linen">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full rounded-full bg-navy py-3 text-sm font-bold text-white"
              >
                View {filteredProducts.length} Styles
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
