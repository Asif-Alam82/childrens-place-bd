"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Mail, Clock, ShieldCheck, Globe } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { siteConfig } from "@/lib/data";

export function Footer() {
  const mainLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/products", label: "Products Portfolio" },
    { href: "/factory", label: "Factory & Compliance" },
    { href: "/contact", label: "Contact Us" },
  ];

  const programmeLinks = [
    { href: "/products?category=baby", label: "Infant & Baby Programme (0–2Y)" },
    { href: "/products?category=boys", label: "Boys' Knit & Woven Wear" },
    { href: "/products?category=girls", label: "Girls' Dresses & Sets" },
    { href: "/products?category=accessories", label: "Outerwear, School & Accessories" },
    { href: "/factory#compliance", label: "Certifications & Safety" },
  ];

  return (
    <footer className="bg-navy-deep text-ivory/90">
      {/* 4-Color Brand Ribbon */}
      <div className="h-1.5 w-full brand-ribbon" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <BrandLogo inverted />
            </Link>
            <p className="text-sm leading-relaxed text-ivory/75 max-w-sm">
              A leading Bangladeshi knit (60%) and woven (40%) children&apos;s
              apparel manufacturer since {siteConfig.brand.foundedYear}.
              Specialized in set items, in-house embellishments, needle-safe
              production, and compliant export partnerships across the USA,
              Europe, and Asia.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {siteConfig.brandStoryTeaser.certifications.map((cert) => (
                <span
                  key={cert}
                  className="rounded-full border border-white/15 bg-white/8 px-3 py-1 text-[11px] font-semibold text-ivory/90"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-ochre mb-4">
              Company
            </h2>
            <ul className="space-y-2.5 text-sm">
              {mainLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ivory/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Manufacturing Programmes */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-ochre mb-4">
              Product Programmes
            </h2>
            <ul className="space-y-2.5 text-sm">
              {programmeLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ivory/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Corporate Contacts (Directly from Company Profile Brochure) */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-ochre">
              Board &amp; Export Desk
            </h2>
            <ul className="space-y-3 text-sm text-ivory/80">
              {siteConfig.brand.contact.leadershipEmails.map((leader) => (
                <li key={leader.email} className="space-y-0.5">
                  <p className="font-semibold text-white">{leader.name}</p>
                  <p className="text-xs text-ivory/60">{leader.role.en}</p>
                  <a
                    href={`mailto:${leader.email}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-ochre hover:underline"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{leader.email}</span>
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-2 pt-1 text-xs text-ivory/75">
                <MapPin className="w-4 h-4 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
                <span>Dhaka, Bangladesh (Port-Accessible Export Manufacturing Facility)</span>
              </li>
              <li className="flex items-center gap-2 text-xs text-ivory/75">
                <Globe className="w-4 h-4 text-sky shrink-0" aria-hidden="true" />
                <span>Primary Export Markets: USA · Europe · Japan</span>
              </li>
              <li className="flex items-center gap-2 text-xs text-ivory/75">
                <Clock className="w-4 h-4 text-sage shrink-0" aria-hidden="true" />
                <span>Saturday – Thursday · 9:00 AM – 6:00 PM (BST)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Registration Credentials Strip */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ivory/65">
          <p>
            © {new Date().getFullYear()} {siteConfig.brand.name} · &ldquo;
            {siteConfig.brand.tagline.en}&rdquo; · All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
            <span>
              Trade License: {siteConfig.brand.tradeLicense} · VAT:{" "}
              {siteConfig.brand.vatNumber} · TIN: {siteConfig.brand.tinNumber}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
