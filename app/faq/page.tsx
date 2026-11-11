import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import { MessageSquare, Phone, ArrowRight } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Target Environment Services — Cleaning in Kotahena, Colombo",
  description:
    "Find answers to common questions about cleaning prices in LKR, eco-friendly supplies, Kotahena dispatch, background-checked staff, and our 24h satisfaction guarantee.",
};

export default function FaqPage() {
  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = SITE_CONFIG.contact.whatsappNumber.replace(/[^0-9]/g, "");
  const whatsappUrl = hasWa
    ? `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
        "Hello Target Environment Services! I have a question about your cleaning services in Colombo."
      )}`
    : "/contact";

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header (No Eyebrow) */}
      <section className="bg-gradient-to-b from-[#EAF6F2] to-white py-16 md:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="fluid-h1 font-extrabold text-[#1C2B2A] tracking-tight max-w-4xl mx-auto">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#1C2B2A]/80 max-w-2xl mx-auto leading-relaxed">
            Have questions about our cleaning procedures, pricing, eco-safe detergents, or scheduling in Colombo? Find quick answers categorized below.
          </p>
        </div>
      </section>

      {/* Accordion Component with Filter */}
      <FaqAccordion showCategoryFilter />

      {/* Still Have Questions Box */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="p-8 rounded-3xl bg-[#EAF6F2] border border-[#0B5351]/20">
            <h3 className="text-xl font-bold text-[#1C2B2A] font-heading mb-2">
              Have a Specific Question We Haven&apos;t Answered?
            </h3>
            <p className="text-sm text-slate-600 mb-6 max-w-md mx-auto">
              Our Colombo operations coordinator is available 7 days a week to assist you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              {hasWa ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-xs text-white bg-[#0B5351] hover:bg-[#083E3D] flex items-center justify-center gap-2 shadow-sm"
                >
                  <MessageSquare className="w-4 h-4 text-[#3E8E5A]" />
                  <span>Ask on WhatsApp</span>
                </a>
              ) : (
                <Link
                  href="/contact"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-xs text-white bg-[#0B5351] hover:bg-[#083E3D] flex items-center justify-center gap-2 shadow-sm"
                >
                  <MessageSquare className="w-4 h-4 text-[#3E8E5A]" />
                  <span>Send an Inquiry</span>
                </Link>
              )}

              <Link
                href="/pricing"
                className="w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-xs text-[#0B5351] bg-white hover:bg-slate-50 border border-[#0B5351]/20 flex items-center justify-center gap-2"
              >
                <span>Check Service Pricing</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </main>
  );
}
