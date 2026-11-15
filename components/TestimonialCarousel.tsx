"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MessageSquare, CheckCircle2, Star, ArrowRight, Quote } from "@/components/icons";
import { TESTIMONIALS } from "@/lib/config";

interface TestimonialCarouselProps {
  showTeaserOnly?: boolean;
}

export default function TestimonialCarousel({ showTeaserOnly = true }: TestimonialCarouselProps) {
  const [activeTab, setActiveTab] = useState<number>(0);
  const items = showTeaserOnly ? TESTIMONIALS.slice(0, 3) : TESTIMONIALS;

  return (
    <section className="py-16 md:py-24 bg-white border-t border-slate-200 scroll-mt-20" id="reviews">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0F4FA] text-[#1B3B8B] text-xs font-bold mb-3 border border-[#1B3B8B]/15 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#D9252A]" />
            <span>Verified Customer Feedback</span>
          </div>
          <h2 className="fluid-h2 font-black text-[#0F1E36] tracking-tight">
            What Colombo Clients Say About Our Service
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Real feedback from residential homeowners, corporate offices, and property managers across Colombo.
          </p>
        </div>

        {/* 3-Column Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="bg-[#FAFAF8] rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-xs hover:border-[#1B3B8B]/40 hover:shadow-md card-hover-lift flex flex-col justify-between transition-all duration-200"
            >
              <div>
                {/* Star rating & quote icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] font-bold text-[#1B3B8B] bg-[#F0F4FA] px-2.5 py-0.5 rounded-full border border-[#1B3B8B]/15">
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
                  <h4 className="text-sm font-bold text-[#0F1E36] font-heading">
                    {item.name}
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    {item.area}
                  </p>
                </div>

                <div className="flex items-center gap-1 text-[11px] font-bold text-[#22C55E] bg-white px-2 py-1 rounded-lg border border-slate-200 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E]" />
                  <span>Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Bottom Strip */}
        <div className="bg-[#F0F4FA] rounded-2xl p-4 sm:p-5 border border-[#1B3B8B]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="text-xs text-slate-600">
            <strong className="text-[#0F1E36] font-bold block sm:inline mr-2">
              All services backed by our 24-Hour Re-Clean Guarantee:
            </strong>
            If any agreed scope area falls short of your expectations, we re-clean it promptly at zero extra cost.
          </div>
          <Link
            href="/contact"
            className="shrink-0 px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#1B3B8B] hover:bg-[#142C69] transition-all shadow-2xs"
          >
            Leave Feedback
          </Link>
        </div>
      </div>
    </section>
  );
}
