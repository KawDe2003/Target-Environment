import React from "react";
import Link from "next/link";
import { MessageSquare, ArrowRight } from "@/components/icons";
import { TESTIMONIALS_EMPTY_STATE } from "@/lib/config";

interface TestimonialCarouselProps {
  showTeaserOnly?: boolean;
}

export default function TestimonialCarousel({ showTeaserOnly = true }: TestimonialCarouselProps) {
  return (
    <section className="py-16 md:py-24 bg-white" id="reviews">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (No Eyebrow, No Fake Stats) */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="fluid-h2 font-extrabold text-[#0F1E36] tracking-tight">
            Client Reviews &amp; Feedback
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#0F1E36]/75">
            Transparent feedback from residential and corporate clients across Colombo.
          </p>
        </div>

        {/* Honest Sample Copy / Empty Placeholder State (Prompt Item 4) */}
        <div className="max-w-3xl mx-auto bg-[#F0F4FA]/40 rounded-3xl p-8 sm:p-12 border-2 border-dashed border-[#1B3B8B]/25 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#F0F4FA] text-[#1B3B8B] flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="w-7 h-7" />
          </div>

          <h3 className="text-lg font-bold text-[#0F1E36] mb-2 font-heading">
            {TESTIMONIALS_EMPTY_STATE.title}
          </h3>

          <p className="text-base text-[#1B3B8B] font-semibold max-w-lg mx-auto mb-3">
            &ldquo;{TESTIMONIALS_EMPTY_STATE.message}&rdquo;
          </p>

          <p className="text-xs text-slate-500 max-w-md mx-auto mb-6">
            {TESTIMONIALS_EMPTY_STATE.note}
          </p>

          <div className="inline-flex items-center gap-3">
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-xl font-bold text-xs text-[#1B3B8B] bg-white border border-[#1B3B8B]/20 hover:bg-[#F0F4FA] transition-colors"
            >
              Submit Your Review
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
