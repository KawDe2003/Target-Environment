import React, { Suspense } from "react";
import type { Metadata } from "next";
import PricingTable from "@/components/PricingTable";
import PricingCalculator from "@/components/PricingCalculator";
import QuoteForm from "@/components/QuoteForm";
import FaqAccordion from "@/components/FaqAccordion";
import { Sparkles, ShieldCheck, HeartHandshake } from "@/components/icons";

export const metadata: Metadata = {
  title: "Pricing & Instant Quote | Target Environment Services Colombo",
  description:
    "Transparent cleaning rates in Sri Lankan Rupees (LKR). Get an instant quote for house, office, deep cleaning, or move-in cleaning in Kotahena and Colombo with direct WhatsApp booking.",
};

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-gradient-to-b from-teal-50 to-white py-16 md:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/80 text-amber-900 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>Honest &amp; Upfront</span>
          </div>
          <h1 className="fluid-h1 font-extrabold text-[#0F172A] tracking-tight max-w-4xl mx-auto">
            Transparent Pricing &amp; Instant Quote
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            No hidden charges, travel fees, or unexpected extras. Review our tiered packages below or customize your property requirements for an immediate WhatsApp quotation.
          </p>
        </div>
      </section>

      {/* Tiered Packages Section */}
      <PricingTable isFullPage />

      {/* Interactive Pricing Estimator */}
      <PricingCalculator />

      {/* Interactive Quote Form Section */}
      <section className="py-16 bg-slate-100 border-t border-slate-200" id="quote-generator">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<div className="p-8 text-center text-slate-500">Loading quote generator...</div>}>
            <QuoteForm />
          </Suspense>
        </div>
      </section>

      {/* Pricing FAQs */}
      <FaqAccordion showCategoryFilter />
    </main>
  );
}
