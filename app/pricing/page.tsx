import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import PricingTable from "@/components/PricingTable";
import PricingCalculator from "@/components/PricingCalculator";
import QuoteForm from "@/components/QuoteForm";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Cleaning Packages & Free Quotation Request | Target Environmental Services",
  description:
    "Tailored cleaning service packages and free quotations in Colombo. Customize your property requirements and receive an itemized quote with zero advance fees.",
  keywords: [
    "cleaning quotation Colombo",
    "cleaning packages Colombo",
    "annual cleaning contract Colombo",
    "office cleaning quote Sri Lanka",
    "deep cleaning quotation Colombo",
    "commercial cleaning annual contract",
    "residential cleaning quote Colombo",
  ],
  alternates: { canonical: "https://target-env.vercel.app/pricing" },
  openGraph: {
    title: "Cleaning Packages & Free Quotation Request | Target Environmental Services",
    description: "Tailored cleaning packages and free quotations with zero hidden fees across Colombo.",
    url: "https://target-env.vercel.app/pricing",
    locale: "en_LK",
    type: "website",
    images: [
      {
        url: "/images/og-preview.png",
        width: 1200,
        height: 630,
        alt: "Cleaning Service Packages & Quotation — Target Environmental Services Colombo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cleaning Packages & Free Quotation Request | Target Environmental Services",
    description: "Tailored cleaning packages and free quotations with zero hidden fees across Colombo.",
    images: ["/images/og-preview.png"],
  },
};

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header with Back to Home Link */}
      <section className="bg-gradient-to-b from-[#F8FAFC] to-white py-8 sm:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#0F2557] hover:text-[#0B1B3D] transition-colors bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-2xs"
            >
              <span>&larr; Back to Home</span>
            </Link>
          </div>

          <h1 className="fluid-h1 font-bold text-[#0B1B3D] tracking-tight max-w-4xl mx-auto">
            Service Packages &amp; Quotation
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#0B1B3D]/80 max-w-2xl mx-auto leading-relaxed">
            Request a quick quote below or compare our service tiers at the bottom of the page.
          </p>
        </div>
      </section>

      {/* Quick Inquiry Desk moved to top */}
      <section className="py-10 sm:py-14 bg-slate-100 border-b border-slate-200" id="quote-generator">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<div className="p-8 text-center text-slate-500">Loading quote generator...</div>}>
            <QuoteForm />
          </Suspense>
        </div>
      </section>

      {/* Interactive Price Estimator */}
      <PricingCalculator />

      {/* Tiered Packages & Feature Matrix moved to bottom */}
      <PricingTable isFullPage />

      {/* Pricing FAQs */}
      <FaqAccordion showCategoryFilter />
    </main>
  );
}
