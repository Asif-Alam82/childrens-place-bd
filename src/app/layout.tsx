import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  metadataBase: new URL(`https://${siteConfig.brand.domain}`),
  title: {
    default: `${siteConfig.brand.name} — ${siteConfig.brand.tagline.en} | Garment Manufacturer Bangladesh`,
    template: `%s | ${siteConfig.brand.name}`,
  },
  description:
    "Children Place Ltd. is a leading compliant knit (60%) and woven (40%) children's apparel manufacturer in Bangladesh since 1993 — offering in-house embroidery, prints, AOP, needle-safe quality, and export capacity for global retailers.",
  keywords: [
    "Children Place Ltd",
    "kidswear manufacturer Bangladesh",
    "garment factory Bangladesh",
    "knit and woven children apparel exporter",
    "WRAP ACCORD OEKO-TEX garment factory Dhaka",
    "export children clothing manufacturer",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: siteConfig.brand.name,
    title: `${siteConfig.brand.name} — ${siteConfig.brand.tagline.en}`,
    description:
      "Compliant knit & woven kidswear manufacturer in Bangladesh since 1993. Trusted by global retailers across the USA, Europe, and Japan.",
    images: [
      {
        url: siteConfig.hero.image,
        width: 1440,
        height: 810,
        alt: siteConfig.hero.imageAlt.en,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Noto+Sans+Bengali:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-ivory text-navy selection:bg-terracotta/15 selection:text-navy">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-navy focus:px-4 py-2.5 text-sm font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
