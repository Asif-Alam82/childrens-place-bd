import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  metadataBase: new URL(`https://${siteConfig.brand.domain}`),
  title: {
    default: `${siteConfig.brand.name} — ${siteConfig.brand.tagline.en} | Bangladesh Kidswear`,
    template: `%s | ${siteConfig.brand.name}`,
  },
  description:
    "Export-quality Bangladeshi kidswear for ages 0–14 crafted directly in our own WRAP & OEKO-TEX aligned factory since 1993. Soft 100% combed cotton baby, boys', girls', and accessories collections with Cash on Delivery across Bangladesh.",
  keywords: [
    "Children Place Ltd",
    "kidswear Bangladesh",
    "baby clothes Dhaka",
    "export quality kids clothes Bangladesh",
    "Eid kidswear Bangladesh",
    "boys girls newborn clothes BD",
  ],
  openGraph: {
    type: "website",
    locale: "en_BD",
    siteName: siteConfig.brand.name,
    title: `${siteConfig.brand.name} — ${siteConfig.brand.tagline.en}`,
    description:
      "Soft 100% combed cotton, needle-safe stitching, and skin-gentle dyes crafted in Bangladesh since 1993.",
    images: [
      {
        url: siteConfig.hero.image,
        width: 1440,
        height: 810,
        alt: siteConfig.hero.imageAlt.en,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brand.name} — ${siteConfig.brand.tagline.en}`,
    description: "Export-grade kidswear for ages 0–14, crafted in Bangladesh since 1993.",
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
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-ivory text-navy">
        <Providers>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
        </Providers>
      </body>
    </html>
  );
}
