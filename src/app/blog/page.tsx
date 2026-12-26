import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Parenting & Kidswear Care Tips",
  description:
    "Helpful guides for Bangladeshi parents on choosing breathable cotton fabrics, caring for embroidered kidswear, and sizing for ages 0–14.",
};

const ARTICLES = [
  {
    tag: "Fabric Care",
    title: "Why 100% Combed Cotton Matters in Bangladesh's Humid Climate",
    excerpt:
      "Learn how combed single jersey and double-gauze muslin wick moisture gently, prevent heat rash, and stay soft through dozens of family washes.",
    readTime: "3 min read",
    ctaHref: "/shop/baby",
  },
  {
    tag: "Child Safety",
    title: "Inside Needle-Safe & Metal-Checked Children's Apparel",
    excerpt:
      "A behind-the-scenes look at how Children Place Ltd. applies export-grade metal detection, nickel-free snaps, and OEKO-TEX® aligned dyes to every piece.",
    readTime: "4 min read",
    ctaHref: "/about",
  },
  {
    tag: "Festive Styling",
    title: "Dressing Siblings Comfortably for Eid Morning to Evening Dawat",
    excerpt:
      "How airy cotton voile linings, breathable handloom-weave panjabis, and coordinated pastel shades keep children smiling in every family photo.",
    readTime: "3 min read",
    ctaHref: "/shop?collection=eid-festive",
  },
];

export default function BlogPage() {
  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sage mb-2">
            Journal for Parents
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-navy">
            Parenting &amp; Kidswear Care Tips
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-navy/75">
            Practical notes from our fabric engineers and designers to help your
            little ones stay comfortable, safe, and stylish every season.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {ARTICLES.map((post) => (
            <article
              key={post.title}
              className="flex flex-col justify-between rounded-3xl bg-white border border-linen p-7 shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-4">
                  <span className="rounded-full bg-oat px-3 py-1 font-bold text-navy">
                    {post.tag}
                  </span>
                  <span className="text-navy/50">{post.readTime}</span>
                </div>
                <h2 className="font-serif text-xl font-medium text-navy leading-snug">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-navy/75">
                  {post.excerpt}
                </p>
              </div>
              <Link
                href={post.ctaHref}
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-terracotta hover:text-navy transition-colors"
              >
                <span>Explore related collection</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
