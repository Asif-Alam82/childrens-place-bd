"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ShoppingBag, Search } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useCart } from "@/context/CartContext";
import { siteConfig } from "@/lib/data";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-linen">
      {/* Subtle 4-Color Brand Ribbon */}
      <div className="h-1 w-full brand-ribbon" aria-hidden="true" />

      {/* Top International Utility Strip */}
      <div className="bg-navy text-ivory text-[11.5px] py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <p className="truncate font-medium tracking-wide text-ivory/90 text-center md:text-left flex-1">
            {siteConfig.announcementBar.en}
          </p>
          <div className="hidden md:flex items-center gap-4 shrink-0 text-ivory/80 font-medium">
            <Link href="/about" className="hover:text-white transition-colors">
              Our Heritage
            </Link>
            <span className="text-ivory/30">·</span>
            <Link href="/size-guide" className="hover:text-white transition-colors">
              Size Guide
            </Link>
            <span className="text-ivory/30">·</span>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>

      {/* Main Editorial Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20 gap-4">
          {/* Mobile Menu Button */}
          <button
            type="button"
            id="mobile-menu-toggle"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 -ml-2 rounded-lg text-navy hover:bg-oat transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Brand Logo */}
          <Link
            href="/"
            id="navbar-brand-logo"
            className="shrink-0 focus-visible:rounded-md"
            aria-label="Children Place Ltd. Home"
          >
            <BrandLogo />
          </Link>

          {/* Desktop Navigation: New Arrivals, Baby, Boys, Girls, Clothing, Accessories, Sale */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
          >
            {siteConfig.nav.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              const isSale = "highlight" in item && item.highlight;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap px-3 py-2 text-[13.5px] font-semibold tracking-[0.01em] rounded-full transition-colors ${
                    isActive
                      ? isSale
                        ? "bg-[#FFF0ED] text-terracotta"
                        : "bg-oat text-navy"
                      : isSale
                        ? "text-terracotta hover:bg-[#FFF0ED]"
                        : "text-navy/85 hover:text-navy hover:bg-oat/60"
                  }`}
                >
                  {item.label.en}
                </Link>
              );
            })}
          </nav>

          {/* Right Utilities: Shop Search Icon + Shopping Bag */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/shop"
              aria-label="Browse and filter all products"
              className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full text-navy/80 hover:bg-oat hover:text-navy transition-colors"
            >
              <Search className="w-[18px] h-[18px]" aria-hidden="true" />
            </Link>

            <Link
              href="/cart"
              id="navbar-cart-link"
              className="relative inline-flex items-center gap-2 rounded-full bg-oat px-4 py-2 text-sm font-semibold text-navy hover:bg-linen transition-colors whitespace-nowrap"
              aria-label={`Shopping bag (${totalItems} items)`}
            >
              <ShoppingBag className="w-4 h-4 text-navy" aria-hidden="true" />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-navy text-white text-[11px] font-bold">
                {totalItems}
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-linen bg-white px-4 py-5 shadow-xl"
        >
          <div className="flex flex-col gap-1">
            {siteConfig.nav.map((item) => {
              const isActive = pathname === item.href;
              const isSale = "highlight" in item && item.highlight;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-base font-semibold transition-colors ${
                    isActive
                      ? "bg-oat text-navy"
                      : isSale
                        ? "text-terracotta hover:bg-[#FFF0ED]"
                        : "text-navy hover:bg-oat/60"
                  }`}
                >
                  {item.label.en}
                </Link>
              );
            })}
          </div>
          <div className="mt-4 pt-4 border-t border-linen flex flex-wrap items-center gap-4 px-4 text-xs font-semibold text-navy/70">
            <Link href="/about" onClick={() => setMobileOpen(false)}>
              Our Heritage
            </Link>
            <Link href="/size-guide" onClick={() => setMobileOpen(false)}>
              Size Guide
            </Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)}>
              Contact
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
