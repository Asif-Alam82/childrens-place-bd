"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/lib/data";
import { buildWhatsAppUrl, sanitizeInput } from "@/lib/format";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BD_PHONE_REGEX = /^(\+?880|0)1[3-9]\d{8}$/;

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("Customer Order Support");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (sanitizeInput(name).length < 2) next.name = "Please enter your name.";
    if (!EMAIL_REGEX.test(sanitizeInput(email))) {
      next.email = "Please enter a valid email address.";
    }
    if (phone.trim() && !BD_PHONE_REGEX.test(phone.replace(/[\s-]/g, ""))) {
      next.phone = "Enter a valid Bangladesh phone (+8801XXXXXXXXX).";
    }
    if (sanitizeInput(message).length < 10) {
      next.message = "Please enter a short message (at least 10 characters).";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta mb-2">
            We&apos;re Here to Help
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-navy">
            Contact Children Place Ltd.
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-navy/75">
            Questions about sizing, nationwide delivery, or international
            wholesale &amp; export partnerships? Reach our Dhaka team directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-white border border-linen p-6 sm:p-7 space-y-5">
              <h2 className="font-serif text-xl font-medium text-navy">
                Studio &amp; Factory Office
              </h2>
              <ul className="space-y-4 text-sm text-navy/80">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-terracotta shrink-0 mt-1" aria-hidden="true" />
                  <span>{siteConfig.brand.contact.address.en}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-sage shrink-0" aria-hidden="true" />
                  <a href={`tel:${siteConfig.brand.contact.phoneHref}`} className="font-semibold hover:text-terracotta">
                    {siteConfig.brand.contact.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-sky shrink-0" aria-hidden="true" />
                  <a href={`mailto:${siteConfig.brand.contact.supportEmail}`} className="font-semibold hover:text-terracotta">
                    {siteConfig.brand.contact.supportEmail}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-ochre shrink-0 mt-1" aria-hidden="true" />
                  <span>{siteConfig.brand.contact.hours.en}</span>
                </li>
              </ul>

              <a
                href={buildWhatsAppUrl(
                  siteConfig.brand.contact.whatsappNumber,
                  "Hello Children Place Ltd., I have a question about your kidswear collection."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 px-5 text-sm font-bold text-white hover:bg-[#1EB956] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Export / Leadership Contacts from Brochure */}
            <div className="rounded-3xl bg-white border border-linen p-6 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-navy/60">
                Export &amp; Corporate Inquiries
              </h3>
              {siteConfig.brand.contact.leadershipEmails.map((leader) => (
                <div key={leader.email} className="text-sm">
                  <p className="font-semibold text-navy">
                    {leader.name} —{" "}
                    <span className="font-normal text-navy/65">{leader.role.en}</span>
                  </p>
                  <a
                    href={`mailto:${leader.email}`}
                    className="text-xs font-semibold text-terracotta hover:underline"
                  >
                    {leader.email}
                  </a>
                </div>
              ))}
            </div>

            {/* Map Embed Placeholder */}
            <div className="rounded-3xl border border-linen bg-oat p-6 text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-navy/60">
                Google Maps Location Placeholder
              </p>
              <p className="mt-1 text-xs text-navy/70">
                Uttara Sector 4, Dhaka 1230, Bangladesh — Replace with your exact
                Google Maps iframe embed URL when ready.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-linen p-6 sm:p-9">
            {submitted ? (
              <div className="py-10 text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-[#E6F7F4] text-sage mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-2xl font-medium text-navy">
                  Message Received
                </h2>
                <p className="text-sm text-navy/75 max-w-md mx-auto">
                  Thank you, {name}. Our Children Place Ltd. team will respond to{" "}
                  <strong>{email}</strong> during business hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h2 className="font-serif text-2xl font-medium text-navy">
                  Send Us a Message
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold text-navy mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-linen bg-ivory px-4 py-3 text-sm text-navy"
                    />
                    {errors.name && <p className="mt-1 text-xs text-terracotta">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-bold text-navy mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-linen bg-ivory px-4 py-3 text-sm text-navy"
                    />
                    {errors.email && <p className="mt-1 text-xs text-terracotta">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-bold text-navy mb-1.5">
                      Phone / WhatsApp (+880)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 17XX-XXXXXX"
                      className="w-full rounded-xl border border-linen bg-ivory px-4 py-3 text-sm text-navy"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-terracotta">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-bold text-navy mb-1.5">
                      Inquiry Type
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-xl border border-linen bg-ivory px-4 py-3 text-sm text-navy"
                    >
                      <option>Customer Order Support</option>
                      <option>Sizing &amp; Fabric Advice</option>
                      <option>Return / Size Exchange</option>
                      <option>Export &amp; Wholesale Partnership</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-bold text-navy mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you today?"
                    className="w-full rounded-xl border border-linen bg-ivory px-4 py-3 text-sm text-navy"
                  />
                  {errors.message && <p className="mt-1 text-xs text-terracotta">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="rounded-full bg-navy px-8 py-3.5 text-sm font-bold text-white hover:bg-terracotta transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
