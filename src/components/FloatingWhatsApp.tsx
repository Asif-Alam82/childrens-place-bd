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
      className="group fixed bottom-5 right-5 z-50 inline-flex items-center justify-center w-13 h-13 rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#1EB956] hover:scale-105 active:scale-95 transition-all"
    >
      <MessageCircle className="w-6 h-6 fill-white/15" aria-hidden="true" />
      <span className="pointer-events-none absolute right-15 whitespace-nowrap rounded-full bg-navy px-3.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
        Export Desk WhatsApp
      </span>
    </a>
  );
}
