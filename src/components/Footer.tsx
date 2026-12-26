"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { siteConfig } from "@/lib/data";

export function Footer() {
  const shopLinks = [
    { href: "/shop/new-arrivals", label: "New Arrivals" },
    { href: "/shop/baby", label: "Baby (0–2 Years)" },
    { href: "/shop/boys", label: "Boys (2–14 Years)" },
    { href: "/shop/girls", label: "Girls (2–14 Years)" },
    { href: "/shop/accessories", label: "Accessories" },
    { href: "/shop/sale", label: "Sale" },
  ];

  const companyLinks = [
    { href: "/about", label: "Our Story & Factory" },
    { href: "/size-guide", label: "Size Guide (Age & cm)" },
    { href: "/blog", label: "Parenting & Care Tips" },
    { href: "/contact", label: "Contact & Wholesale" },
  ];

  const policyLinks = [
    { href: "/policies/return-exchange", label: "Return & Exchange" },
    { href: "/policies/delivery", label: "Delivery Information" },
    { href: "/policies/privacy", label: "Privacy Policy" },
    { href: "/policies/terms", label: "Terms & Conditions" },
  ];

  return (
    <footer className="bg-navy-deep text-ivory/90">
      {/* Colorful 4-tone Brand Ribbon */}
      <div className="h-1.5 w-full brand-ribbon" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <BrandLogo inverted />
            </Link>
            <p className="text-sm leading-relaxed text-ivory/75 max-w-sm">
              Pioneering export-quality knit and woven children&apos;s apparel in
              Bangladesh since 1993. Soft combed cotton, strict needle safety,
              and joyful colorful craftsmanship for ages 0 to 12.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={siteConfig.brand.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-sky/20 border border-sky/40 px-4 py-2 text-xs font-semibold text-white hover:bg-sky transition-colors"
                aria-label="Children Place Ltd on Facebook"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
                Facebook
              </a>
              <a
                href={siteConfig.brand.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-berry/20 border border-berry/40 px-4 py-2 text-xs font-semibold text-white hover:bg-berry transition-colors"
                aria-label="Children Place Ltd on Instagram"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                Instagram
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-ochre mb-4">
              Shop
            </h2>
            <ul className="space-y-2.5 text-sm">
              {shopLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ivory/75 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Policies Column */}
          <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-6">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-ochre mb-3">
                Brand &amp; Care
              </h2>
              <ul className="space-y-2 text-sm">
                {companyLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-ivory/75 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-ochre mb-3">
                Policies
              </h2>
              <ul className="space-y-2 text-sm">
                {policyLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-ivory/75 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact & Payment Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-ochre">
              Get in Touch
            </h2>
            <ul className="space-y-3 text-sm text-ivory/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
                <span>{siteConfig.brand.contact.address.en}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-sage shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${siteConfig.brand.contact.phoneHref}`}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.brand.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-ochre shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.brand.contact.supportEmail}`}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.brand.contact.supportEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-sky shrink-0 mt-0.5" aria-hidden="true" />
                <span>{siteConfig.brand.contact.hours.en}</span>
              </li>
            </ul>

            <div className="pt-2">
              <p className="text-[11px] uppercase tracking-wider text-ivory/55 mb-2">
                Accepted Payments
              </p>
              <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold">
                {["Cash on Delivery", "bKash", "Nagad", "Visa / Card"].map((method) => (
                  <span
                    key={method}
                    className="rounded-md border border-white/15 bg-white/8 px-2.5 py-1 text-ivory/90"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Compliance Strip */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ivory/65">
          <p>
            © {new Date().getFullYear()} {siteConfig.brand.name} • All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
            <span>
              Trade License: {siteConfig.brand.tradeLicense} • VAT: {siteConfig.brand.vatNumber}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
