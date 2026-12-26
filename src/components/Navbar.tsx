"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Mail, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { siteConfig } from "@/lib/data";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/factory", label: "Factory" },
  { href: "/contact", label: "Contact Us" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-linen">
      {/* 4-Color Joyful Brand Ribbon */}
      <div className="h-1 w-full brand-ribbon" aria-hidden="true" />

      {/* Top B2B Manufacturer Credentials Bar */}
      <div className="bg-navy text-ivory text-[11.5px] py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <p className="truncate font-medium tracking-wide text-ivory/90 text-center md:text-left flex-1">
            Export-Grade Knit &amp; Woven Kidswear Manufacturer in Bangladesh · Est.{" "}
            {siteConfig.brand.foundedYear} · WRAP, ACCORD &amp; OEKO-TEX® Aligned
          </p>
          <div className="hidden md:flex items-center gap-4 shrink-0 text-ivory/85 font-medium">
            <a
              href="mailto:shameem@childrenplacebd.com"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-ochre" aria-hidden="true" />
              <span>shameem@childrenplacebd.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row: Home | About Us | Products | Factory | Contact Us */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20 gap-4">
          {/* Mobile Menu Toggle */}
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

          {/* Clean 5-Item Corporate Manufacturer Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-2 xl:gap-3"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/" || pathname === ""
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap px-4 py-2 text-sm font-semibold rounded-full transition-colors ${
                    isActive
                      ? "bg-oat text-terracotta"
                      : "text-navy/85 hover:text-navy hover:bg-oat/60"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right B2B Inquiry CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/contact"
              id="navbar-inquiry-cta"
              className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-terracotta transition-colors whitespace-nowrap shadow-2xs"
            >
              <span>Request Quote</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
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
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-base font-semibold transition-colors ${
                    isActive
                      ? "bg-oat text-terracotta"
                      : "text-navy hover:bg-oat/60"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="mt-4 pt-4 border-t border-linen px-4 text-xs text-navy/70 space-y-1">
            <p className="font-semibold text-navy">Export &amp; Buyer Desk</p>
            <a
              href="mailto:shameem@childrenplacebd.com"
              className="text-terracotta font-semibold block"
            >
              shameem@childrenplacebd.com
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
