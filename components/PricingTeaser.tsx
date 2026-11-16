"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck, Sparkles } from "@/components/icons";
import { PRICING_TIERS } from "@/lib/config";

export default function PricingTeaser() {
  return (
    <section className="py-16 md:py-20 bg-white border-b border-slate-200 scroll-mt-20" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0F4FA] text-[#1B3B8B] text-xs font-bold mb-3 border border-[#1B3B8B]/15">
            <span className="w-2 h-2 rounded-full bg-[#D9252A]" />
            <span>Honest &amp; Transparent Rates</span>
          </div>

          <h2 className="fluid-h2 font-black text-[#0F1E36] tracking-tight">
            Transparent Rates in Sri Lankan Rupees (LKR)
          </h2>

          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            From single-visit residential refreshes starting at LKR 8,500 to comprehensive corporate annual contracts. No hidden fees or surprise travel surcharges.
          </p>

          <div className="mt-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F0F4FA] border border-[#1B3B8B]/20 text-[#1B3B8B] text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
            <span>Estimated pricing — final quote confirmed after property inspection</span>
          </div>
        </div>

        {/* 4 Tier Overview Cards (Teaser format) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {PRICING_TIERS.map((tier) => {
            const isPopular = tier.popular;
            const isAnnual = tier.id === "essential-annual";
            const isElite = tier.id === "elite-deep";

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
                className={`p-6 rounded-3xl border flex flex-col justify-between transition-all duration-200 card-hover-lift ${
                  isAnnual
                    ? "bg-[#0F1E36] text-white border-[#D9252A]/50 shadow-md ring-1 ring-[#D9252A]/30"
                    : isPopular
                    ? "bg-[#1B3B8B] text-white border-[#1B3B8B] shadow-md ring-2 ring-[#1B3B8B]/20"
                    : isElite
                    ? "bg-white text-[#0F1E36] border-[#1B3B8B]/40 shadow-xs hover:border-[#1B3B8B]"
                    : "bg-[#FAFAF8] text-[#0F1E36] border-slate-200/90 shadow-2xs hover:border-[#1B3B8B]/30"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        isAnnual
                          ? "bg-[#D9252A] text-white"
                          : isPopular
                          ? "bg-[#D9252A] text-white animate-pulse-subtle"
                          : isElite
                          ? "bg-[#1B3B8B] text-white"
                          : "bg-[#F0F4FA] text-[#1B3B8B] border border-[#1B3B8B]/15"
                      }`}
                    >
                      {badgeLabel}
                    </span>
                  </div>

                  <h3
                    className={`text-base font-bold font-heading mb-1 leading-snug ${
                      isPopular || isAnnual ? "text-white" : "text-[#0F1E36]"
                    }`}
                  >
                    {tier.name}
                  </h3>

                  <p
                    className={`text-xs mb-4 line-clamp-2 ${
                      isPopular || isAnnual ? "text-[#E2EAF8]" : "text-slate-500"
                    }`}
                  >
                    {tier.tagline}
                  </p>

                  <div className="mb-4 pb-4 border-b border-white/20">
                    <span
                      className={`text-2xl font-black font-heading block ${
                        isPopular || isAnnual ? "text-white" : "text-[#0F1E36]"
                      }`}
                    >
                      {tier.startingPrice}
                    </span>
                    <span
                      className={`text-[11px] font-semibold ${
                        isPopular || isAnnual ? "text-[#93C5FD]" : "text-slate-500"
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
                            isAnnual ? "text-[#4ADE80]" : isPopular ? "text-[#93C5FD]" : "text-[#22C55E]"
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
                  className={`w-full py-2.5 px-3 rounded-xl font-bold text-xs text-center flex items-center justify-center gap-1.5 transition-all ${
                    isAnnual || isPopular
                      ? "bg-white text-[#0F1E36] hover:bg-slate-100 shadow-sm"
                      : "bg-[#1B3B8B] text-white hover:bg-[#142C69]"
                  }`}
                >
                  <span>View Details &amp; Calculator</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* CTA to Full /pricing page with Interactive Calculator */}
        <div className="bg-[#F0F4FA] rounded-3xl p-6 sm:p-8 border border-[#1B3B8B]/15 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h3 className="text-lg font-bold text-[#0F1E36] font-heading mb-1">
              Want to customize your layout and get an instant cost calculation?
            </h3>
            <p className="text-xs text-slate-600">
              Use our interactive Colombo Cleaning Cost Calculator to select bedrooms, bathrooms, and add-on specialties.
            </p>
          </div>

          <Link
            href="/pricing"
            className="shrink-0 px-8 py-4 rounded-xl font-bold text-sm text-white bg-[#D9252A] hover:bg-[#B91C1C] shadow-md hover:shadow-lg transition-all duration-200 active:scale-98 flex items-center gap-2"
          >
            <span>See Full Pricing &amp; Get an Estimate</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
