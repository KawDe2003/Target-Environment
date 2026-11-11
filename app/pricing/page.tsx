import React, { Suspense } from "react";
import type { Metadata } from "next";
import PricingTable from "@/components/PricingTable";
import PricingCalculator from "@/components/PricingCalculator";
import QuoteForm from "@/components/QuoteForm";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Pricing & Instant Quote | Target Environment Services — Cleaning in Kotahena, Colombo",
  description:
    "Transparent cleaning rates in Sri Lankan Rupees (LKR). Review our tiered packages or calculate an estimate for house, office, and deep cleaning in Kotahena and Colombo.",
};

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header (No Eyebrow) */}
      <section className="bg-gradient-to-b from-[#EAF6F2] to-white py-16 md:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="fluid-h1 font-extrabold text-[#1C2B2A] tracking-tight max-w-4xl mx-auto">
            Transparent Rates &amp; Estimate Calculator
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#1C2B2A]/80 max-w-2xl mx-auto leading-relaxed">
            Clear upfront estimates in Sri Lankan Rupees (LKR). Review our tiered packages below or customize your property requirements.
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
