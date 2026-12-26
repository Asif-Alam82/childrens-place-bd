import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Factory,
  Scissors,
  ShieldCheck,
  Sun,
  HeartHandshake,
  ClipboardList,
  Award,
  CheckCircle2,
  Flame,
  ArrowRight,
} from "lucide-react";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Factory, Production & Compliance",
  description:
    "Explore Children Place Ltd.'s compliant garment factory in Bangladesh: 60% knit / 40% woven, 66-line expansion, in-house embroidery & AOP, ERP/TLS planning, needle safety, worker welfare, and solar sustainability.",
};

const PLANNING_SYSTEMS = [
  {
    title: "EO (Order Enquiry) Confirmation Chart",
    detail:
      "First-stage confirmation establishing prospective delivery schedules with buyers and measuring factory order allocation per month.",
  },
  {
    title: "6-Month Projection Plan",
    detail:
      "Tracks order forecasts alongside expected capacity across 6-month and monthly windows so proactive capacity decisions are taken early.",
  },
  {
    title: "Critical Path Tracking",
    detail:
      "Maintained ground-up by our factory store department to monitor every trim, accessory, and fabric milestone for every individual contract.",
  },
  {
    title: "6-Week Rolling Line Plan & SMV",
    detail:
      "Updated weekly by IE and planning teams using styling & SMV calculations to allocate lines for peak efficiency and transparent costing.",
  },
  {
    title: "Monthly Order Projection (MOP) & Weekly Exception Reports",
    detail:
      "Daily/weekly management review centering on timely shipments and proactively resolving urgent pre-production or logistics bottlenecks.",
  },
  {
    title: "Lean Manufacturing, Integrated ERP & Traffic Light System (TLS)",
    detail:
      "End-to-end lean ethos governing raw material consumption, energy efficiency, and real-time inline quality monitoring across every line.",
  },
];

export default function FactoryPage() {
  return (
    <div className="bg-ivory min-h-screen">
      {/* Factory Hero */}
      <section className="bg-white border-b border-linen py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sage inline-flex items-center gap-1.5">
              <Factory className="w-4 h-4" aria-hidden="true" />
              <span>Factory &amp; Infrastructure · Bangladesh</span>
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-navy leading-tight">
              Compliant, Scalable &amp; Built for Precision Kidswear
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-navy/80">
              Children Place Ltd. operates a vertically integrated, compliant
              garment manufacturing establishment designed specifically around
              the exacting safety, embellishment, and on-time delivery standards
              of international USA, European, and Japanese retailers.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="rounded-2xl bg-[#FFF0ED] border border-[#F9C9BF] p-4">
                <p className="font-serif text-2xl font-semibold text-terracotta">
                  800,000 pcs
                </p>
                <p className="text-xs font-semibold text-navy/75 mt-0.5">
                  Monthly Capacity (400K Sets)
                </p>
              </div>
              <div className="rounded-2xl bg-[#E6F7F4] border border-[#BFE7DF] p-4">
                <p className="font-serif text-2xl font-semibold text-sage">
                  66 Lines
                </p>
                <p className="text-xs font-semibold text-navy/75 mt-0.5">
                  22 Running · Up to 2,112 Machines
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border-4 border-ivory bg-oat">
              <Image
                src={siteConfig.brandStoryTeaser.image}
                alt="Children Place Ltd modern sunlit garment factory floor and quality inspection"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Capacity Metrics Strip */}
      <section className="py-10 bg-navy text-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            { num: "4.0M + 5.0M", label: "Annual Woven & Knit Sets Capacity" },
            { num: "60% / 40%", label: "Knit & Woven Production Ratio" },
            { num: "770 → 2,112", label: "Machine Sets & Expansion Roadmap" },
            { num: "1,239", label: "Employees (867 Female · 372 Male)" },
          ].map((m) => (
            <div key={m.label}>
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-ochre">
                {m.num}
              </p>
              <p className="mt-1 text-xs text-ivory/80">{m.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* In-House Embellishments & Fabric Capabilities */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-white border border-linen p-7 sm:p-9 space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-[#FFF0ED] text-terracotta flex items-center justify-center">
              <Scissors className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-2xl font-medium text-navy">
              In-House Embellishment &amp; Printing Unit
            </h2>
            <p className="text-sm leading-relaxed text-navy/80">
              Capitalizing on our internal embellishment infrastructure allows
              us to maintain strict colorfastness, child-safe inks, faster lead
              times, and cost-competitive solutions for our global buyers:
            </p>
            <ul className="space-y-2 text-sm text-navy font-medium pt-1">
              {[
                "Sophisticated Metallic & Sequin Embroidery",
                "Intricate Chest Prints: Pigment, Puff, Glitter & Rubber variants",
                "Dedicated In-House All-Over Print (AOP) Facility",
                "Multi-skilled technical product development & sample-making team",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-white border border-linen p-7 sm:p-9 space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-[#E6F7F4] text-sage flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-2xl font-medium text-navy">
              Child Safety, Fabric Range &amp; Quality Storage
            </h2>
            <p className="text-sm leading-relaxed text-navy/80">
              Our strategic mill partnerships span both local and imported
              fabrics — from 100% cotton single jersey and polyester knits to
              yummy, gauge, crepe, denim, rayon, and linen.
            </p>
            <ul className="space-y-2 text-sm text-navy font-medium pt-1">
              {[
                "Stringent needle-safety regulations on every sewing line",
                "100% meticulous metal detection checks prior to packaging",
                "Moisture-controlled finished garment storage rooms",
                "OEKO-TEX® Standard 100 & ZDHC chemical compliance alignment",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Production Planning & Management (From Brochure Page) */}
      <section className="py-16 sm:py-20 bg-white border-y border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky mb-2 inline-flex items-center gap-1.5">
              <ClipboardList className="w-4 h-4" aria-hidden="true" />
              <span>Operational Discipline</span>
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy">
              Production Planning &amp; Management Systems
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PLANNING_SYSTEMS.map((sys, idx) => (
              <div
                key={sys.title}
                className="rounded-2xl bg-ivory border border-linen p-6 space-y-2.5"
              >
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-navy text-white text-xs font-bold">
                  {idx + 1}
                </span>
                <h3 className="font-serif text-lg font-semibold text-navy">
                  {sys.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-navy/75">
                  {sys.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workforce Welfare, Fire Safety & Sustainability */}
      <section className="py-16 sm:py-20 mint-surface border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-3xl bg-white border border-linen p-7 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#EDF5FD] text-sky flex items-center justify-center">
              <HeartHandshake className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-xl font-medium text-navy">
              Workforce Welfare
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-navy/80 leading-relaxed">
              <li>• Subsidized food and free transportation for all factory workers</li>
              <li>• Monthly attendance bonus for 100% attendance records</li>
              <li>• Free medical &amp; healthcare facilities (1 first-aid trained staff per 150 employees)</li>
              <li>• Provident fund facility provided for all employees</li>
            </ul>
          </div>

          <div className="rounded-3xl bg-white border border-linen p-7 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#FFF0ED] text-terracotta flex items-center justify-center">
              <Flame className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-xl font-medium text-navy">
              Building &amp; Fire Safety
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-navy/80 leading-relaxed">
              <li>• ACCORD-aligned electrical &amp; structural building safety</li>
              <li>• RCD-protected power distribution across production floors</li>
              <li>• Central fire defense, wet fire hydrant system &amp; floor firefighting gear</li>
              <li>• Wide push-bar fire exits, CCTV security &amp; regular firefighting drills</li>
            </ul>
          </div>

          <div className="rounded-3xl bg-white border border-linen p-7 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#E6F7F4] text-sage flex items-center justify-center">
              <Sun className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-xl font-medium text-navy">
              Environmental Sustainability
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-navy/80 leading-relaxed">
              <li>• Solar-generated electricity &amp; energy-efficient servo motors</li>
              <li>• Full LED lighting installed throughout factory floors</li>
              <li>• Rainwater harvesting &amp; advanced water treatment practices</li>
              <li>• Encouraging recycled &amp; eco-responsible raw material sourcing</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Compliance & Audit Schedule CTA */}
      <section id="compliance" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-ivory border border-linen p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-sage inline-flex items-center gap-1.5">
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>Compliance &amp; Ethical Certifications</span>
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy">
                Transparent Compliance Ready for Buyer Audits
              </h2>
              <div className="flex flex-wrap gap-2">
                {siteConfig.brandStoryTeaser.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="rounded-full bg-white border border-sage/25 px-4 py-1.5 text-xs font-bold text-navy"
                  >
                    {cert}
                  </span>
                ))}
              </div>
              <p className="text-xs text-navy/65">
                Trade License: {siteConfig.brand.tradeLicense} · VAT RC:{" "}
                {siteConfig.brand.vatNumber} · TIN: {siteConfig.brand.tinNumber}
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-navy px-8 py-4 text-sm font-bold text-white hover:bg-terracotta transition-colors shrink-0"
            >
              <span>Schedule a Factory Audit / Visit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
