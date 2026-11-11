"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, ChevronLeft, ChevronRight, CheckCircle2, ArrowRight } from "@/components/icons";
import { TESTIMONIALS } from "@/lib/config";

interface TestimonialCarouselProps {
  showTeaserOnly?: boolean;
}

export default function TestimonialCarousel({ showTeaserOnly = true }: TestimonialCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews = TESTIMONIALS;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const current = reviews[currentIndex];

  return (
    <section className="py-16 md:py-24 bg-white" id="reviews">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
              <span>Customer Satisfaction</span>
            </div>
            <h2 className="fluid-h2 font-extrabold text-[#0F172A] tracking-tight">
              Loved by Colombo Homes &amp; Offices
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Read authentic feedback from our clients in Kotahena, Colombo 7, Fort, Dehiwala, and beyond.
            </p>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-[#0D9488] shadow-xs transition-colors focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-[#0D9488] shadow-xs transition-colors focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
              aria-label="Next review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Featured Testimonial Card */}
        <div className="bg-gradient-to-br from-slate-50 to-teal-50/40 rounded-3xl p-6 sm:p-10 border border-teal-100 shadow-md relative overflow-hidden">
          <div className="max-w-3xl">
            {/* Stars */}
            <div className="flex items-center gap-1 mb-4">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-500" />
              ))}
              <span className="ml-2 text-xs font-bold text-slate-600">
                5.0 Verified Clean
              </span>
            </div>

            {/* Quote */}
            <blockquote className="text-base sm:text-xl text-slate-800 font-medium leading-relaxed mb-6 italic">
              &ldquo;{current.comment}&rdquo;
            </blockquote>

            {/* Author Meta */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200/60">
              <div>
                <h4 className="text-base font-bold text-[#0F172A] flex items-center gap-2">
                  <span>{current.name}</span>
                  {current.verified && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3 text-[#22C55E]" />
                      Verified Colombo Client
                    </span>
                  )}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  {current.roleOrLocation} • <span className="font-semibold text-slate-700">{current.area}</span>
                </p>
              </div>

              <div className="text-right">
                <span className="text-xs font-semibold text-teal-800 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
                  {current.service}
                </span>
                <span className="block text-[10px] text-slate-400 mt-1">
                  Cleaned in {current.date}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2.5 rounded-full transition-all ${
                currentIndex === idx ? "w-8 bg-[#0D9488]" : "w-2.5 bg-slate-300 hover:bg-slate-400"
              }`}
              aria-label={`Jump to review ${idx + 1}`}
            />
          ))}
        </div>

        {showTeaserOnly && (
          <div className="mt-8 text-center">
            <Link
              href="/testimonials"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0D9488] hover:text-[#0F766E] hover:underline"
            >
              <span>Read all verified customer reviews</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
