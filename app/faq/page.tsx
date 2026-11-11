import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import { MessageSquare, Phone, Sparkles, ArrowRight } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Target Environment Services Colombo",
  description:
    "Find answers to common questions about cleaning prices in LKR, eco-friendly supplies, Kotahena dispatch, background-checked staff, and our 24h satisfaction guarantee.",
};

export default function FaqPage() {
  const cleanWaNumber = SITE_CONFIG.contact.whatsappNumber.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
    "Hello Target Environment Services! I have a specific question about your cleaning services in Colombo."
  )}`;

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-gradient-to-b from-teal-50 to-white py-16 md:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100/70 text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>Help &amp; Knowledge Base</span>
          </div>
          <h1 className="fluid-h1 font-extrabold text-[#0F172A] tracking-tight max-w-4xl mx-auto">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Have questions about our cleaning procedures, pricing, eco-safe detergents, or scheduling in Colombo? Find quick answers categorized below.
          </p>
        </div>
      </section>

      {/* Accordion Component with Filter */}
      <FaqAccordion showCategoryFilter />

      {/* Still Have Questions Box */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="p-8 rounded-3xl bg-teal-50 border border-teal-200/80">
            <h3 className="text-xl font-bold text-[#0F172A] font-heading mb-2">
              Have a Specific Question We Haven&apos;t Answered?
            </h3>
            <p className="text-sm text-slate-600 mb-6 max-w-md mx-auto">
              Our Colombo operations coordinator is available 7 days a week on WhatsApp and telephone to assist you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-xs text-white bg-[#0D9488] hover:bg-[#0F766E] flex items-center justify-center gap-2 shadow-sm"
              >
                <MessageSquare className="w-4 h-4 text-[#22C55E]" />
                <span>Ask on WhatsApp</span>
              </a>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-xs text-slate-900 bg-[#F59E0B] hover:bg-[#D97706] flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Visit Contact Page</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
