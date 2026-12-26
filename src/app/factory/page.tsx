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
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/lib/data";
import { assetPath } from "@/lib/format";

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
      {/* Factory Hero — Showcasing Real Factory Building Photograph */}
      <section className="bg-white border-b border-linen/80 section-space">
        <div className="container-premium grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="eyebrow-label text-sage inline-flex items-center gap-1.5">
              <Factory className="w-4 h-4" aria-hidden="true" />
              <span>Factory &amp; Infrastructure · Bangladesh</span>
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-navy leading-[1.1] tracking-[-0.025em]">
              Compliant, Scalable &amp; Built for Precision Kidswear
            </h1>
            <p className="text-base sm:text-[17px] leading-[1.68] text-navy/80">
              Children Place Ltd. operates a vertically integrated, compliant
              garment manufacturing establishment designed specifically around
              the exacting safety, embellishment, and on-time delivery standards
              of international USA, European, and Japanese retailers.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="card-elevated p-4 sm:p-5">
                <p className="font-serif text-2xl font-semibold text-navy">
                  800,000 pcs
                </p>
                <p className="text-xs font-semibold text-sage mt-1">
                  Monthly Capacity (400K Sets)
                </p>
              </div>
              <div className="card-elevated p-4 sm:p-5">
                <p className="font-serif text-2xl font-semibold text-navy">
                  66 Lines
                </p>
                <p className="text-xs font-semibold text-sage mt-1">
                  22 Running · Up to 2,112 Machines
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            {/* Real Factory Building Picture from Brochure Cover */}
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-lg border border-linen bg-oat">
              <Image
                src={assetPath("/images/brand/brochure-cover.jpg")}
                alt="Children Place Ltd. factory building exterior in Bangladesh"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Capacity Metrics Strip */}
      <section className="py-12 bg-navy text-ivory">
        <div className="container-premium grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            { num: "4.0M + 5.0M", label: "Annual Woven & Knit Sets Capacity" },
            { num: "60% / 40%", label: "Knit & Woven Production Ratio" },
            { num: "770 → 2,112", label: "Machine Sets & Expansion Roadmap" },
            { num: "1,239", label: "Employees (867 Female · 372 Male)" },
          ].map((m) => (
            <div key={m.label} className="p-2">
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-ochre tracking-tight">
                {m.num}
              </p>
              <p className="mt-1.5 text-xs text-ivory/85">{m.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* In-House Embellishments & Fabric Capabilities */}
      <section className="container-premium section-space">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <div className="card-elevated p-7 sm:p-9 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-oat text-terracotta flex items-center justify-center">
                <Scissors className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-serif text-2xl font-semibold text-navy tracking-tight">
                In-House Embellishment &amp; Printing Unit
              </h2>
              <p className="text-[15px] leading-[1.68] text-navy/80">
                Capitalizing on our internal embellishment infrastructure allows
                us to maintain strict colorfastness, child-safe inks, faster lead
                times, and cost-competitive solutions for our global buyers:
              </p>
              <ul className="space-y-2.5 text-[15px] text-navy font-medium pt-1">
                {[
                  "Sophisticated Metallic & Sequin Embroidery",
                  "Intricate Chest Prints: Pigment, Puff, Glitter & Rubber variants",
                  "Dedicated In-House All-Over Print (AOP) Facility",
                  "Multi-skilled technical product development & sample-making team",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-terracotta shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-elevated p-7 sm:p-9 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-sage-soft text-sage flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-serif text-2xl font-semibold text-navy tracking-tight">
                Child Safety, Fabric Range &amp; Quality Storage
              </h2>
              <p className="text-[15px] leading-[1.68] text-navy/80">
                Our strategic mill partnerships span both local and imported
                fabrics — from 100% cotton single jersey and polyester knits to
                yummy, gauge, crepe, denim, rayon, and linen.
              </p>
              <ul className="space-y-2.5 text-[15px] text-navy font-medium pt-1">
                {[
                  "Stringent needle-safety regulations on every sewing line",
                  "100% meticulous metal detection checks prior to packaging",
                  "Moisture-controlled finished garment storage rooms",
                  "OEKO-TEX® Standard 100 & ZDHC chemical compliance alignment",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-sage shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Production Planning & Management */}
      <section className="section-space bg-white border-y border-linen/80">
        <div className="container-premium">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
              <div className="lg:col-span-7">
                <p className="eyebrow-label text-sky mb-2.5 inline-flex items-center gap-1.5">
                  <ClipboardList className="w-4 h-4" aria-hidden="true" />
                  <span>Operational Discipline</span>
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy tracking-[-0.02em]">
                  Production Planning &amp; Management Systems
                </h2>
              </div>
              <div className="lg:col-span-5">
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-linen bg-oat shadow-xs">
                  <Image
                    src={siteConfig.brandStoryTeaser.image}
                    alt="Children Place Ltd modern sunlit garment production floor and quality inspection"
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {PLANNING_SYSTEMS.map((sys, idx) => (
                <div key={sys.title} className="card-elevated p-6 space-y-3">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-navy text-white text-xs font-bold">
                    {idx + 1}
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-navy">
                    {sys.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-navy/75">
                    {sys.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Workforce Welfare, Fire Safety & Sustainability — Single Sage Accent */}
      <section className="section-space mint-surface border-b border-linen/80">
        <div className="container-premium">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="card-elevated p-7 space-y-3.5">
                <div className="w-10 h-10 rounded-xl bg-sage-soft text-sage flex items-center justify-center">
                  <HeartHandshake className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-xl font-semibold text-navy">
                  Workforce Welfare
                </h2>
                <ul className="space-y-2.5 text-sm text-navy/80 leading-relaxed">
                  <li>• Subsidized food and free transportation for all factory workers</li>
                  <li>• Monthly attendance bonus for 100% attendance records</li>
                  <li>• Free medical &amp; healthcare facilities (1 first-aid trained staff per 150 employees)</li>
                  <li>• Provident fund facility provided for all employees</li>
                </ul>
              </div>

              <div className="card-elevated p-7 space-y-3.5">
                <div className="w-10 h-10 rounded-xl bg-sage-soft text-sage flex items-center justify-center">
                  <Flame className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-xl font-semibold text-navy">
                  Building &amp; Fire Safety
                </h2>
                <ul className="space-y-2.5 text-sm text-navy/80 leading-relaxed">
                  <li>• ACCORD-aligned electrical &amp; structural building safety</li>
                  <li>• RCD-protected power distribution across production floors</li>
                  <li>• Central fire defense, wet fire hydrant system &amp; floor firefighting gear</li>
                  <li>• Wide push-bar fire exits, CCTV security &amp; regular firefighting drills</li>
                </ul>
              </div>

              <div className="card-elevated p-7 space-y-3.5">
                <div className="w-10 h-10 rounded-xl bg-sage-soft text-sage flex items-center justify-center">
                  <Sun className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-xl font-semibold text-navy">
                  Environmental Sustainability
                </h2>
                <ul className="space-y-2.5 text-sm text-navy/80 leading-relaxed">
                  <li>• Solar-generated electricity &amp; energy-efficient servo motors</li>
                  <li>• Full LED lighting installed throughout factory floors</li>
                  <li>• Rainwater harvesting &amp; advanced water treatment practices</li>
                  <li>• Encouraging recycled &amp; eco-responsible raw material sourcing</li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Compliance & Audit Schedule CTA */}
      <section id="compliance" className="section-space bg-white">
        <div className="container-premium">
          <Reveal>
            <div className="rounded-2xl bg-ivory border border-linen p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-2xs">
              <div className="space-y-4 max-w-2xl">
                <p className="eyebrow-label text-sage inline-flex items-center gap-1.5">
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <span>Compliance &amp; Ethical Certifications</span>
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy tracking-tight">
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
              <Link href="/contact" className="btn-primary shrink-0">
                <span>Schedule a Factory Audit / Visit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
