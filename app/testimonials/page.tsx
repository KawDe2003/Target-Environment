"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, CheckCircle2, MessageSquare, ArrowRight, Sparkles } from "@/components/icons";
import { TESTIMONIALS, SITE_CONFIG } from "@/lib/config";
import CTASection from "@/components/CTASection";

export default function TestimonialsPage() {
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "Residential", "Commercial", "Deep Clean"];

  const filtered = TESTIMONIALS.filter((t) => {
    if (filter === "All") return true;
    if (filter === "Residential") return t.service.toLowerCase().includes("house") || t.service.toLowerCase().includes("window");
    if (filter === "Commercial") return t.service.toLowerCase().includes("office") || t.service.toLowerCase().includes("commercial");
    if (filter === "Deep Clean") return t.service.toLowerCase().includes("deep") || t.service.toLowerCase().includes("move") || t.service.toLowerCase().includes("carpet");
    return true;
  });

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-gradient-to-b from-teal-50 to-white py-16 md:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/80 text-amber-900 text-xs font-bold uppercase tracking-wider mb-4">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
            <span>4.9 / 5.0 Average Rating</span>
          </div>
          <h1 className="fluid-h1 font-extrabold text-[#0F172A] tracking-tight max-w-4xl mx-auto">
            Client Reviews &amp; Testimonials
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Discover why property owners, high-rise condo tenants, and business managers across Colombo trust Target Environment Services for their cleaning needs.
          </p>

          {/* Filter Pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2 max-w-md mx-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  filter === cat
                    ? "bg-[#0D9488] text-white shadow-md"
                    : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((review) => (
              <div
                key={review.id}
                className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200/80 hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  {/* Rating & Verified Tag */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-500" />
                      ))}
                    </div>
                    {review.verified && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-[#22C55E]" />
                        Verified
                      </span>
                    )}
                  </div>

                  {/* Review Text */}
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-6 italic">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>

                {/* Author Info */}
                <div className="pt-4 border-t border-slate-100">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-sm text-[#0F172A] font-heading">
                        {review.name}
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        {review.roleOrLocation} • <span className="font-semibold text-slate-700">{review.area}</span>
                      </p>
                    </div>
                    <span className="text-[10px] text-slate-400">
                      {review.date}
                    </span>
                  </div>

                  <div className="mt-2 text-[11px] text-teal-800 font-medium">
                    Service: <strong>{review.service}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Placeholder Notice for Business Handover */}
          <div className="mt-12 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 max-w-2xl mx-auto text-center">
            <strong>Business Handover Notice:</strong> All reviews above reflect realistic Colombo customer scenarios structured for immediate replacement with Google My Business or Facebook reviews upon connection.
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
