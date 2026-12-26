"use client";

import React, { useEffect, useState } from "react";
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
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/88 backdrop-blur-xl border-b border-linen shadow-[0_8px_28px_-18px_rgba(22,43,70,0.22)]"
          : "bg-white/95 backdrop-blur-md border-b border-linen/80"
      }`}
    >
      {/* 4-Color Joyful Brand Ribbon */}
      <div className="h-1 w-full brand-ribbon" aria-hidden="true" />

      {/* Top B2B Manufacturer Credentials Bar */}
      <div className="bg-navy text-ivory text-[11px] sm:text-xs py-2 px-3 sm:px-4">
        <div className="container-premium !px-0 flex items-center justify-between gap-4">
          <p className="truncate font-medium tracking-wide text-ivory/90 text-center md:text-left flex-1">
            Export-Grade Knit &amp; Woven Kidswear Manufacturer in Bangladesh · Est.{" "}
            {siteConfig.brand.foundedYear} · WRAP, ACCORD &amp; OEKO-TEX® Aligned
          </p>
          <div className="hidden md:flex items-center gap-4 shrink-0 text-ivory/90 font-medium">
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
      <div className="container-premium !px-3 sm:!px-6 lg:!px-8">
        <div className="flex items-center justify-between h-16 sm:h-[74px] gap-2 sm:gap-4">
          {/* Left: Hamburger + Logo */}
          <div className="flex items-center gap-1 sm:gap-3 min-w-0">
            <button
              type="button"
              id="mobile-menu-toggle"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 -ml-1 rounded-xl text-navy hover:bg-oat transition-colors shrink-0 cursor-pointer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-panel"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link
              href="/"
              id="navbar-brand-logo"
              className="shrink-0 min-w-0 focus-visible:rounded-md"
              aria-label="Children Place Ltd. Home"
            >
              <BrandLogo />
            </Link>
          </div>

          {/* Desktop Navigation with Clear Active Indicator */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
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
                  aria-current={isActive ? "page" : undefined}
                  className={`relative whitespace-nowrap px-4 py-2 text-sm font-semibold rounded-full transition-colors ${
                    isActive
                      ? "bg-oat text-navy"
                      : "text-navy/75 hover:text-navy hover:bg-oat/60"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full bg-terracotta"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right B2B Inquiry CTA — Guaranteed full-fit with clear gap at 360px, 390px, 414px */}
          <div className="flex items-center shrink-0">
            <Link
              href="/contact"
              id="navbar-inquiry-cta"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-navy px-2.5 min-[390px]:px-3 sm:px-5 py-2 sm:py-2.5 text-[11px] min-[390px]:text-[11.5px] sm:text-sm font-semibold text-white hover:bg-terracotta transition-all whitespace-nowrap shadow-xs hover:shadow-md"
            >
              <span>Request Quote</span>
              <ArrowUpRight className="hidden sm:inline w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Full-Width Slide-Down Mobile Menu Panel with Large 48px+ Tap Targets */}
      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="lg:hidden fixed inset-x-0 top-[calc(theme(spacing.16)+2.25rem)] bottom-0 z-50 bg-white/98 backdrop-blur-xl border-t border-linen overflow-y-auto animate-fade-up"
        >
          <nav
            aria-label="Mobile Navigation"
            className="container-premium py-6 flex flex-col justify-between min-h-full"
          >
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/" || pathname === ""
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between min-h-[52px] px-4 py-3 rounded-2xl text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-oat text-navy border-l-4 border-terracotta"
                        : "text-navy/85 hover:bg-ivory"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="text-[11px] font-bold uppercase tracking-wider text-terracotta">
                        Current
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-linen space-y-4">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="btn-primary w-full"
              >
                <span>Request Quote</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <div className="rounded-2xl bg-ivory border border-linen p-4 text-xs text-navy/75 space-y-1">
                <p className="font-bold text-navy">Export &amp; Buyer Desk</p>
                <a
                  href="mailto:shameem@childrenplacebd.com"
                  className="text-terracotta font-semibold inline-flex items-center gap-1.5 py-1"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>shameem@childrenplacebd.com</span>
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
