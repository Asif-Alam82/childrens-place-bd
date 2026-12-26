"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/format";

export function FloatingWhatsApp() {
  const greeting =
    "Hello Children Place Ltd., I would like to connect regarding kidswear manufacturing, sample development, or export inquiries.";
  const href = buildWhatsAppUrl(siteConfig.brand.contact.whatsappNumber, greeting);

  return (
    <a
      id="floating-whatsapp-button"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Connect with Children Place Ltd. Export Desk on WhatsApp"
      title="Export & Buyer Desk on WhatsApp"
      style={{
        bottom: "max(1rem, env(safe-area-inset-bottom))",
        right: "max(1rem, env(safe-area-inset-right))",
      }}
      className="group fixed z-40 inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#1E9E52] text-white shadow-[0_6px_20px_-4px_rgba(22,43,70,0.3)] ring-2 ring-white/80 hover:bg-[#198746] hover:scale-105 active:scale-95 transition-all"
    >
      <MessageCircle className="w-5 h-5" aria-hidden="true" />
      <span className="pointer-events-none hidden sm:inline-block absolute right-14 whitespace-nowrap rounded-full bg-navy px-3.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
        Export Desk WhatsApp
      </span>
    </a>
  );
}
