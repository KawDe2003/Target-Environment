import React from "react";
import Link from "next/link";
import { ArrowLeft, MessageSquare, ShieldCheck } from "@/components/icons";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import CTASection from "@/components/CTASection";

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#F8FAFC] to-white py-10 sm:py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2557] bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-2xs hover:bg-[#F8FAFC] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#0F2557] text-xs font-bold mb-4 border border-[#E2E8F0] shadow-2xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
            <span>27+ Years of Trusted Colombo Service</span>
          </div>

          <h1 className="fluid-h1 font-extrabold text-[#0B1B3D] tracking-tight max-w-4xl mx-auto">
            Client Testimonials &amp; Reviews
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Verified feedback from Colombo homeowners, facility managers, and property owners served from our Grandpass headquarters.
          </p>
        </div>
      </section>

      {/* Full Verified Testimonials Grid / Mobile Carousel */}
      <TestimonialCarousel showTeaserOnly={false} />

      {/* Submit Feedback Prompt */}
      <section className="py-12 bg-slate-50 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#F8FAFC] text-[#0F2557] flex items-center justify-center mx-auto border border-[#E2E8F0]">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#0B1B3D] font-heading">
              Had a Cleaning Visit Recently? Share Your Experience
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              Every service is backed by our 24-hour supervisor re-clean guarantee. Send us your review or inspection feedback directly.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                href="/contact#quote"
                className="w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#0F2557] hover:bg-[#0B1B3D] transition-all flex items-center justify-center"
              >
                Send Feedback or Book Service
              </Link>
              <Link
                href="/pricing"
                className="w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-xl font-semibold text-xs sm:text-sm text-[#0F2557] bg-[#F8FAFC] hover:bg-[#E2EAF8] border border-[#0F2557]/15 transition-all flex items-center justify-center"
              >
                View Packages &amp; Quotations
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
