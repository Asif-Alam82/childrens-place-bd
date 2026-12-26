"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Ruler, ArrowRight } from "lucide-react";
import { sizeGuideGroups } from "@/lib/data";

export default function SizeGuidePage() {
  const [activeId, setActiveId] = useState(sizeGuideGroups[0].id);
  const current =
    sizeGuideGroups.find((g) => g.id === activeId) ?? sizeGuideGroups[0];

  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta mb-2 inline-flex items-center gap-1.5">
            <Ruler className="w-4 h-4" aria-hidden="true" />
            <span>Fit &amp; Measurements</span>
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-navy">
            Children Place Ltd. Size Guide (0–14 Years)
          </h1>
          <p className="mt-3 text-sm sm:text-base text-navy/75 leading-relaxed">
            Our garments follow international export-grade sizing tailored for
            comfortable movement. Measure your child&apos;s height barefoot from
            head to toe in centimeters for the most accurate fit.
          </p>
        </div>

        {/* Age Group Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-6" role="tablist">
          {sizeGuideGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={activeId === group.id}
              onClick={() => setActiveId(group.id)}
              className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                activeId === group.id
                  ? "bg-navy text-white shadow-xs"
                  : "bg-white border border-linen text-navy/80 hover:bg-oat"
              }`}
            >
              {group.label}
            </button>
          ))}
        </div>

        {/* Active Table */}
        <div className="rounded-3xl bg-white border border-linen p-6 sm:p-8 shadow-2xs">
          <h2 className="font-serif text-2xl font-medium text-navy">
            {current.label}
          </h2>
          <p className="mt-1 text-sm text-navy/65 mb-6">{current.subtitle}</p>

          <div className="overflow-x-auto rounded-2xl border border-linen">
            <table className="w-full text-left text-sm">
              <thead className="bg-oat text-navy font-bold">
                <tr>
                  <th className="px-5 py-3.5">Size</th>
                  <th className="px-5 py-3.5">Age Range</th>
                  <th className="px-5 py-3.5">Height (cm)</th>
                  <th className="px-5 py-3.5">Chest (cm)</th>
                  <th className="px-5 py-3.5">Waist (cm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-linen bg-white">
                {current.rows.map((row) => (
                  <tr key={row.size} className="hover:bg-ivory/70">
                    <td className="px-5 py-3.5 font-bold text-navy">{row.size}</td>
                    <td className="px-5 py-3.5 text-navy/80">{row.age}</td>
                    <td className="px-5 py-3.5 text-navy/80">{row.heightCm}</td>
                    <td className="px-5 py-3.5 text-navy/80">{row.chestCm}</td>
                    <td className="px-5 py-3.5 text-navy/80">{row.waistCm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 rounded-2xl bg-[#FFF5E6] border border-[#F7DFB5] p-4 text-xs sm:text-sm text-navy/80">
            <strong>Sizing Tip:</strong> When in doubt between two sizes, we
            recommend sizing up — and remember every order includes our{" "}
            <strong>7-Day Easy Size Exchange</strong> across Bangladesh.
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-bold text-white hover:bg-terracotta transition-colors"
          >
            <span>Shop with Confidence</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
