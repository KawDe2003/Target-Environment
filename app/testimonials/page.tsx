"use client";

import React from "react";
import Link from "next/link";
import { MessageSquare, ArrowRight } from "@/components/icons";
import { TESTIMONIALS_EMPTY_STATE } from "@/lib/config";
import CTASection from "@/components/CTASection";

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#EAF6F2] to-white py-16 md:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="fluid-h1 font-extrabold text-[#1C2B2A] tracking-tight max-w-4xl mx-auto">
            Client Testimonials &amp; Reviews
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#1C2B2A]/80 max-w-2xl mx-auto leading-relaxed">
            Transparent feedback from residential and corporate property owners across Colombo.
          </p>
        </div>
      </section>

      {/* Reviews Placeholder State (Prompt Item 4: honest placeholder, not styled as a fake review) */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-14 border-2 border-dashed border-[#0B5351]/30 text-center shadow-xs">
            <div className="w-16 h-16 rounded-2xl bg-[#EAF6F2] text-[#0B5351] flex items-center justify-center mx-auto mb-5">
              <MessageSquare className="w-8 h-8" />
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1C2B2A] font-heading mb-3">
              {TESTIMONIALS_EMPTY_STATE.title}
            </h2>

            <div className="p-6 bg-[#EAF6F2]/30 rounded-2xl border border-slate-200 max-w-xl mx-auto mb-6">
              <p className="text-base sm:text-lg font-semibold text-[#0B5351] leading-relaxed">
                &ldquo;{TESTIMONIALS_EMPTY_STATE.message}&rdquo;
              </p>
            </div>

            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mb-8">
              {TESTIMONIALS_EMPTY_STATE.note}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/contact"
                className="w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#0B5351] hover:bg-[#083E3D] transition-all"
              >
                Send Us Your Feedback
              </Link>
              <Link
                href="/pricing"
                className="w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-xs sm:text-sm text-[#0B5351] bg-[#EAF6F2] hover:bg-[#d8ece5] transition-all"
              >
                View Services &amp; Rates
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
