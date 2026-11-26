"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { MessageSquare, CheckCircle2, Star, ArrowRight, Quote } from "@/components/icons";
import { TESTIMONIALS } from "@/lib/config";
import MobileCarouselIndicators from "@/components/MobileCarouselIndicators";

interface TestimonialCarouselProps {
  showTeaserOnly?: boolean;
}

export default function TestimonialCarousel({ showTeaserOnly = true }: TestimonialCarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const items = showTeaserOnly ? TESTIMONIALS.slice(0, 3) : TESTIMONIALS;

  return (
    <section className="py-10 sm:py-16 md:py-24 bg-white border-t border-slate-200 scroll-mt-20" id="reviews">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8FAFC] text-[#0F2557] text-xs font-bold mb-3 border border-[#E2E8F0] shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
            <span>Verified Customer Feedback</span>
          </div>
          <h2 className="fluid-h2 font-black text-[#0B1B3D] tracking-tight">
            What Colombo Clients Say About Our Service
          </h2>
          <p className="mt-2 text-xs sm:text-base text-slate-600">
            Real feedback from residential homeowners, corporate offices, and property managers across Colombo.
          </p>
        </div>

        {/* Mobile Swipe Hint */}
        <div className="sm:hidden flex items-center justify-between text-xs text-slate-500 mb-3 px-1">
          <span className="font-semibold">Swipe to read verified client feedback</span>
          <span className="text-[#0F2557] font-bold text-[11px]">Reviews →</span>
        </div>

        {/* Testimonials: Swipe Carousel on Mobile (<640px), 3-col Grid on Desktop */}
        <div
          ref={carouselRef}
          className={`flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 ${
            showTeaserOnly ? "md:grid-cols-3" : "lg:grid-cols-4"
          } sm:gap-6 mb-2 sm:mb-10 scrollbar-none`}
        >
          {items.map((item) => (
            <div
              key={item.id}
              className="shrink-0 w-[84vw] max-w-[340px] sm:w-auto snap-center bg-[#F8FAFC] rounded-2xl p-4 sm:p-7 border border-[#E2E8F0] shadow-xs hover:border-[#0F2557]/40 hover:shadow-md card-hover-lift flex flex-col justify-between transition-all duration-200"
            >
              <div>
                {/* Star rating & quote icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1" aria-label={`${item.rating} out of 5 stars`}>
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] font-bold text-[#0F2557] bg-white px-2.5 py-0.5 rounded-full border border-[#E2E8F0]">
                    {item.service}
                  </span>
                </div>

                {/* Comment */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-6 font-normal">
                  &ldquo;{item.comment}&rdquo;
                </p>
              </div>

              {/* Client info & verified badge */}
              <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-[#0B1B3D] font-heading">
                    {item.name}
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    {item.area}
                  </p>
                </div>

                <div className="flex items-center gap-1 text-[11px] font-bold text-[#16A34A] bg-white px-2 py-1 rounded-lg border border-slate-200 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
                  <span>Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <MobileCarouselIndicators containerRef={carouselRef} total={items.length} className="mb-4" />

        {/* Trust Bottom Strip */}
        <div className="bg-[#F8FAFC] rounded-2xl p-4 sm:p-5 border border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="text-xs text-slate-600">
            <strong className="text-[#0B1B3D] font-bold block sm:inline mr-2">
              All services backed by our 24-Hour Re-Clean Guarantee:
            </strong>
            If any agreed scope area falls short of your expectations, we re-clean it promptly at zero extra cost.
          </div>
          <Link
            href="/contact"
            className="shrink-0 px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#0F2557] hover:bg-[#0B1B3D] transition-all shadow-2xs"
          >
            Leave Feedback
          </Link>
        </div>
      </div>
    </section>
  );
}
