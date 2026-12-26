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

  const isRouteActive = (href: string) =>
    href === "/"
      ? pathname === "/" || pathname === ""
      : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl border-b border-linen shadow-[0_8px_28px_-18px_rgba(22,43,70,0.22)]"
          : "bg-white/98 backdrop-blur-md border-b border-linen/80"
      }`}
    >
      {/* 4-Color Joyful Brand Ribbon */}
      <div className="h-1 w-full brand-ribbon" aria-hidden="true" />

      {/* Top B2B Manufacturer Credentials Bar (includes mobile Request Quote pill so Brand Logo has full breathing room) */}
      <div className="bg-navy text-ivory text-[11px] sm:text-xs py-1.5 sm:py-2 px-3 sm:px-4">
        <div className="container-premium !px-0 flex items-center justify-between gap-3">
          <p className="truncate font-medium tracking-wide text-ivory/90 text-left flex-1">
            Export-Grade Knit &amp; Woven Kidswear Manufacturer in Bangladesh · Est.{" "}
            {siteConfig.brand.foundedYear} · WRAP, ACCORD &amp; OEKO-TEX® Aligned
          </p>
          {/* Mobile Request Quote pill — 100% visible on 360px/390px/414px without crowding Brand Logo */}
          <Link
            href="/contact"
            id="navbar-inquiry-cta-mobile"
            className="sm:hidden shrink-0 inline-flex items-center gap-1 rounded-full bg-terracotta px-3 py-1 text-[11px] font-bold text-white hover:bg-terracotta-dark transition-colors whitespace-nowrap"
          >
            <span>Request Quote</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </Link>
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

      {/* Main Navigation Row — Spacious height for prominent Brand Logo & Tagline */}
      <div className="container-premium !px-3 sm:!px-6 lg:!px-8">
        <div className="flex items-center justify-between h-[68px] sm:h-[82px] lg:h-[88px] gap-2 sm:gap-4">
          {/* Left: Hamburger + Prominent Brand Logo */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              id="mobile-menu-toggle"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 -ml-1 rounded-xl text-navy hover:bg-oat transition-colors shrink-0 cursor-pointer"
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
            className="hidden lg:flex items-center gap-1 xl:gap-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative whitespace-nowrap px-3.5 xl:px-4 py-2 text-sm font-semibold rounded-full transition-colors ${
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

          {/* Desktop / Tablet Request Quote CTA */}
          <div className="hidden sm:flex items-center shrink-0">
            <Link
              href="/contact"
              id="navbar-inquiry-cta"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-terracotta transition-all whitespace-nowrap shadow-xs hover:shadow-md"
            >
              <span>Request Quote</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Always-Visible Mobile Navigation Strip (Home · About Us · Products · Factory · Contact Us) */}
      <nav
        aria-label="Mobile Quick Navigation"
        className="lg:hidden border-t border-linen/80 bg-ivory/95 px-1.5 py-2"
      >
        <div className="flex items-center justify-between gap-0.5 max-w-md mx-auto">
          {NAV_ITEMS.map((item) => {
            const isActive = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap rounded-full px-1.5 min-[390px]:px-2 py-1.5 text-[10.5px] min-[390px]:text-[11px] sm:text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-navy text-white shadow-2xs"
                    : "text-navy/80 hover:bg-oat hover:text-navy"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* In-Flow Slide-Down Mobile Menu Panel */}
      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="lg:hidden border-t border-linen bg-white shadow-xl max-h-[calc(100vh-8rem)] overflow-y-auto"
        >
          <nav
            aria-label="Mobile Navigation"
            className="px-4 py-5 space-y-2"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between min-h-[50px] px-4 py-3 rounded-2xl text-base font-semibold transition-colors ${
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

            <div className="pt-4 mt-3 border-t border-linen space-y-3">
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
