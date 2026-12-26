import type { Locale, LocalizedText } from "@/types/store";

const BENGALI_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBengaliDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => BENGALI_DIGITS[Number(d)] ?? d);
}

/**
 * Formats Bangladeshi Taka prices like ৳1,250 (or ৳১,২৫০ in Bangla mode)
 */
export function formatBDT(amount: number, locale: Locale = "en"): string {
  const formatted = amount.toLocaleString("en-US");
  if (locale === "bn") {
    return `৳${toBengaliDigits(formatted)}`;
  }
  return `৳${formatted}`;
}

export function t(text: LocalizedText, locale: Locale = "en"): string {
  return locale === "bn" ? (text.bn ?? text.en) : text.en;
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanPhone = phoneDigits.replace(/[^\d]/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function sanitizeInput(input: string): string {
  return input.replace(/[<>]/g, "").trim();
}

export function assetPath(path: string): string {
  if (!path.startsWith("/")) return path;
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (base && path.startsWith(`${base}/`)) return path;
  return `${base}${path}`;
}
