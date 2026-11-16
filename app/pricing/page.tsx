import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import PricingTable from "@/components/PricingTable";
import PricingCalculator from "@/components/PricingCalculator";
import QuoteForm from "@/components/QuoteForm";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Cleaning Service Rates in LKR & Instant Cost Calculator | Target Environmental Services",
  description:
    "Transparent cleaning rates in Sri Lankan Rupees (LKR) with no hidden fees. From Basic Refresh at LKR 8,500 to Annual Commercial Contracts. Use our instant Colombo cost calculator.",
  keywords: [
    "cleaning prices Sri Lanka",
    "cleaning rates Colombo LKR",
    "annual cleaning contract Colombo",
    "office cleaning price Sri Lanka",
    "deep cleaning cost Colombo",
    "commercial cleaning annual contract",
    "residential cleaning prices Colombo",
  ],
  alternates: { canonical: "https://target-env.vercel.app/pricing" },
  openGraph: {
    title: "Cleaning Service Rates in LKR & Instant Cost Calculator | Target Environmental Services",
    description: "From LKR 8,500 for home cleans to LKR 240,000/year annual commercial contracts. Transparent rates with no hidden fees.",
    url: "https://target-env.vercel.app/pricing",
    locale: "en_LK",
    type: "website",
    images: [
      {
        url: "/images/og-preview.svg",
        width: 1200,
        height: 630,
        alt: "Cleaning Service Rates in LKR — Target Environmental Services Colombo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cleaning Service Rates in LKR & Instant Cost Calculator | Target Environmental Services",
    description: "Upfront rates in LKR & interactive cost calculator for Colombo properties.",
    images: ["/images/og-preview.svg"],
  },
};

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header with Back to Home Link */}
      <section className="bg-gradient-to-b from-[#F0F4FA] to-white py-14 sm:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#1B3B8B] hover:text-[#0F1E36] transition-colors bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-2xs"
            >
              <span>&larr; Back to Home</span>
            </Link>
          </div>

          <h1 className="fluid-h1 font-black text-[#0F1E36] tracking-tight max-w-4xl mx-auto">
            Transparent Rates &amp; Estimate Calculator
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#0F1E36]/80 max-w-2xl mx-auto leading-relaxed">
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
