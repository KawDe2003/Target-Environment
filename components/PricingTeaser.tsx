"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck, Sparkles } from "@/components/icons";
import { PRICING_TIERS } from "@/lib/config";
import MobileCarouselIndicators from "@/components/MobileCarouselIndicators";

export default function PricingTeaser() {
  const carouselRef = useRef<HTMLDivElement>(null);
  return (
    <section className="py-10 sm:py-16 md:py-20 bg-white border-b border-slate-200 scroll-mt-20" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8FAFC] text-[#0F2557] text-xs font-bold mb-3 border border-[#E2E8F0]">
            <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
            <span>Service Packages &amp; Quotations</span>
          </div>

          <h2 className="fluid-h2 font-black text-[#0B1B3D] tracking-tight">
            Tailored Service Packages &amp; Free Quotations
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            From single-visit residential refreshes to comprehensive corporate facility contracts. Every cleaning scope is custom-quoted to your exact floor plan with zero hidden fees.
          </p>

          <div className="mt-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F2557] text-[11px] sm:text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
            <span>All services are custom quoted • Zero advance deposit required</span>
          </div>
        </div>

        {/* Mobile Swipe Hint */}
        <div className="sm:hidden flex items-center justify-between text-xs text-slate-500 mb-3 px-1">
          <span className="font-semibold">Swipe to compare 4 packages</span>
          <span className="text-[#0F2557] font-bold text-[11px]">Packages →</span>
        </div>

        {/* 4 Tier Overview Cards: Horizontal Snap Carousel on Mobile (<640px), Grid on Tablet & Desktop */}
        <div
          ref={carouselRef}
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6 mb-2 sm:mb-12 no-scrollbar"
        >
          {PRICING_TIERS.map((tier, idx) => {
            const isPopular = tier.popular;
            const isAnnual = tier.id === "essential-annual";
            const isElite = tier.id === "deep-sanitization";

            const badgeLabel = isAnnual
              ? "Annual Plan"
              : isPopular
              ? "Most Popular"
              : isElite
              ? "Elite Tier"
              : "Basic Tier";

            return (
              <div
                key={tier.id}
                style={{ animationDelay: `${idx * 70}ms` }}
                className={`shrink-0 w-[82vw] max-w-[320px] sm:w-auto snap-center p-5 sm:p-6 rounded-2xl border flex flex-col justify-between transition-all duration-200 card-hover-lift animate-fade-in-up ${
                  isAnnual
                    ? "bg-[#0B1B3D] !text-white border-slate-700 shadow-md ring-1 ring-[#DC2626]/30"
                    : isPopular
                    ? "bg-[#0F2557] !text-white border-[#0F2557] shadow-md ring-2 ring-[#0F2557]/20"
                    : isElite
                    ? "bg-white text-[#0B1B3D] border-[#E2E8F0] shadow-xs hover:border-[#0F2557]"
                    : "bg-[#F8FAFC] text-[#0B1B3D] border-[#E2E8F0] shadow-2xs hover:border-[#0F2557]/30"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-[10.5px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        isAnnual
                          ? "bg-[#DC2626] text-white"
                          : isPopular
                          ? "bg-[#DC2626] text-white animate-pulse-subtle"
                          : isElite
                          ? "bg-[#0F2557] text-white"
                          : "bg-white text-[#0F2557] border border-[#E2E8F0]"
                      }`}
                    >
                      {badgeLabel}
                    </span>
                  </div>

                  <h3
                    className={`text-base font-bold font-heading mb-1 leading-snug ${
                      isPopular || isAnnual ? "text-white" : "text-[#0B1B3D]"
                    }`}
                  >
                    {tier.name}
                  </h3>

                  <p
                    className={`text-xs mb-4 line-clamp-2 ${
                      isPopular || isAnnual ? "text-[#E2E8F0]" : "text-slate-600"
                    }`}
                  >
                    {tier.tagline}
                  </p>

                  <div
                    className={`mb-4 pb-4 border-b ${
                      isPopular || isAnnual ? "border-white/20" : "border-slate-200"
                    }`}
                  >
                    <span
                      className={`text-2xl font-black font-heading block ${
                        isPopular || isAnnual ? "text-white" : "text-[#0B1B3D]"
                      }`}
                    >
                      {tier.startingPrice}
                    </span>
                    <span
                      className={`text-[11px] font-semibold ${
                        isPopular || isAnnual ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {tier.frequency}
                    </span>
                  </div>

                  <ul className="space-y-2 text-xs mb-6">
                    {tier.highlights.slice(0, 3).map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check
                          className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            isAnnual ? "text-[#4ADE80]" : isPopular ? "text-[#93C5FD]" : "text-[#16A34A]"
                          }`}
                        />
                        <span
                          className={
                            isPopular || isAnnual ? "text-white font-medium" : "text-slate-600"
                          }
                        >
                          {h}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/pricing"
                  className={`w-full py-2.5 px-3 rounded-xl font-bold text-xs text-center flex items-center justify-center gap-1.5 transition-all active:scale-95 group ${
                    isAnnual || isPopular
                      ? "bg-white text-[#0B1B3D] hover:bg-slate-100 shadow-sm"
                      : "bg-[#0F2557] text-white hover:bg-[#0B1B3D]"
                  }`}
                >
                  <span>View Scope &amp; Get Quote</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            );
          })}
        </div>

        <MobileCarouselIndicators containerRef={carouselRef} total={PRICING_TIERS.length} className="mb-6" />

        {/* CTA to Full /pricing page with Interactive Calculator */}
        <div className="bg-[#F8FAFC] rounded-2xl p-6 sm:p-8 border border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h3 className="text-lg font-bold text-[#0B1B3D] font-heading mb-1">
              Want to configure your layout and get an immediate customized quotation?
            </h3>
            <p className="text-xs text-slate-600">
              Use our interactive Colombo Scope &amp; Quotation Estimator to select bedrooms, bathrooms, and add-on specialties.
            </p>
          </div>

          <Link
            href="/pricing"
            className="shrink-0 px-8 py-4 rounded-xl font-bold text-sm text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 flex items-center gap-2 btn-shine group"
          >
            <span>Configure Scope &amp; Request Quote</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
