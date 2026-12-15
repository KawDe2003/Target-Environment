import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import CTASection from "@/components/CTASection";
import { ArrowLeft } from "@/components/icons";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Target Environmental Services",
  description:
    "Answers to common questions about our residential, commercial, and institutional cleaning services across Colombo and Greater Colombo.",
  alternates: { canonical: "https://target-env.vercel.app/faq" },
  robots: { index: false, follow: true }, // Phase 2 review pending
};

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-b from-[#F8FAFC] to-white py-8 sm:py-14 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2557] bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-2xs hover:bg-[#F8FAFC] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>
          <h1 className="fluid-h1 font-bold text-[#0B1B3D] tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-600">
            Phase 2 review — Serving Colombo and Greater Colombo within a 30 km radius.
          </p>
        </div>
      </section>

      <FaqAccordion showCategoryFilter />
      <CTASection />
    </main>
  );
}
