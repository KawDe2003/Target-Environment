import React from "react";
import Link from "next/link";
import { Check, X, ArrowRight } from "@/components/icons";
import { PRICING_TIERS, SITE_CONFIG } from "@/lib/config";

interface PricingTableProps {
  isFullPage?: boolean;
}

export default function PricingTable({ isFullPage = false }: PricingTableProps) {
  return (
    <section className="py-16 md:py-24 bg-white scroll-mt-20 border-b border-slate-200" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0F4FA] text-[#1B3B8B] text-xs font-bold mb-3 border border-[#1B3B8B]/15">
            <span className="w-2 h-2 rounded-full bg-[#D9252A]" />
            <span>Honest &amp; Upfront</span>
          </div>
          <h2 className="fluid-h2 font-black text-[#0F1E36] tracking-tight">
            Transparent Rates in Sri Lankan Rupees (LKR)
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Choose the cleaning tier that matches your property size and cleaning requirements.
          </p>

          {/* Professional transparency disclaimer */}
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F0F4FA] border border-[#1B3B8B]/20 text-[#1B3B8B] text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
            <span>Estimated pricing — final quote confirmed after property inspection</span>
          </div>
        </div>

        {/* Pricing Tier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch pt-4">
          {PRICING_TIERS.map((tier) => {
            const isPopular = tier.popular;
            const isAnnual = tier.id === "essential-annual";
            const isElite = tier.id === "elite-deep";
            const isBasic = tier.id === "basic-refresh";

            // Determine unique, accurate badge
            const badgeLabel = isAnnual
              ? "Annual Contract"
              : isPopular
              ? "Most Popular in Colombo"
              : isElite
              ? "Elite Tier"
              : "Basic Tier";

            return (
              <div
                key={tier.id}
                className={`relative flex flex-col justify-between p-7 rounded-3xl transition-all duration-300 card-hover-lift ${
                  isAnnual
                    ? "bg-[#0F1E36] text-white shadow-2xl ring-2 ring-[#D9252A]/50 border-2 border-[#D9252A]/70"
                    : isPopular
                    ? "bg-[#1B3B8B] text-white shadow-2xl ring-4 ring-[#1B3B8B]/20 transform lg:-translate-y-2 border-2 border-[#1B3B8B]"
                    : isElite
                    ? "bg-white border-2 border-[#1B3B8B]/40 text-[#0F1E36] shadow-md hover:border-[#1B3B8B]"
                    : "bg-white border-2 border-slate-200 text-[#0F1E36] hover:border-[#1B3B8B]/40 shadow-sm"
                }`}
              >
                {/* Badges for all 4 tiers */}
                <div
                  className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-black tracking-wider uppercase shadow-md ${
                    isAnnual
                      ? "bg-[#D9252A] text-white ring-2 ring-white/20"
                      : isPopular
                      ? "bg-[#D9252A] text-white animate-pulse-subtle ring-2 ring-white/20"
                      : isElite
                      ? "bg-[#1B3B8B] text-white"
                      : "bg-[#F0F4FA] text-[#1B3B8B] border border-[#1B3B8B]/20"
                  }`}
                >
                  {badgeLabel}
                </div>

                <div>
                  {/* Tier Title & Tagline */}
                  <div className="mb-6 pt-2">
                    <h3
                      className={`text-xl font-black font-heading mb-1 ${
                        isPopular || isAnnual ? "text-white" : "text-[#0F1E36]"
                      }`}
                    >
                      {tier.name}
                    </h3>
                    <p
                      className={`text-xs ${
                        isAnnual ? "text-[#93C5FD]" : isPopular ? "text-[#E2EAF8]" : "text-slate-500"
                      }`}
                    >
                      {tier.tagline}
                    </p>
                  </div>

                  {/* Price Block */}
                  <div className="mb-6 pb-6 border-b border-slate-200/40">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider block mb-1 ${
                        isPopular || isAnnual ? "text-slate-200" : "text-slate-500"
                      }`}
                    >
                      {isAnnual ? "Annual Contract Rate" : "Estimated Starting Rate"}
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span
                        className={`font-black font-heading ${
                          isAnnual ? "text-2xl sm:text-3xl text-white" : isPopular ? "text-3xl sm:text-4xl text-white" : "text-3xl sm:text-4xl text-[#0F1E36]"
                        }`}
                      >
                        {tier.startingPrice}
                      </span>
                      {isAnnual && <span className="text-sm text-[#93C5FD] font-bold">/yr</span>}
                    </div>
                    <span
                      className={`text-xs mt-1 block font-bold ${
                        isAnnual ? "text-[#93C5FD]" : isPopular ? "text-[#93C5FD]" : "text-[#1B3B8B]"
                      }`}
                    >
                      {tier.frequency}
                    </span>
                  </div>

                  {/* Ideal For */}
                  <div
                    className={`p-3.5 rounded-xl mb-6 text-xs leading-relaxed ${
                      isAnnual
                        ? "bg-white/10 text-white border border-white/10"
                        : isPopular
                        ? "bg-white/10 text-white border border-white/10"
                        : "bg-[#F0F4FA] text-[#0F1E36]"
                    }`}
                  >
                    <strong className={isPopular || isAnnual ? "text-[#93C5FD]" : "text-[#1B3B8B]"}>
                      Best for:
                    </strong>{" "}
                    {tier.idealFor}
                  </div>

                  {/* Features List with High Contrast */}
                  <div className="space-y-3 mb-8">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider block ${
                        isPopular || isAnnual ? "text-slate-200" : "text-slate-700"
                      }`}
                    >
                      Included in Scope:
                    </span>
                    <ul className="space-y-3 text-xs sm:text-sm">
                      {tier.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <Check
                            className={`w-5 h-5 shrink-0 mt-0.5 ${
                              isAnnual ? "text-[#4ADE80]" : isPopular ? "text-[#93C5FD]" : "text-[#22C55E]"
                            }`}
                          />
                          <span
                            className={isPopular || isAnnual ? "text-white font-medium" : "text-[#0F1E36]"}
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                      {tier.excluded &&
                        tier.excluded.map((item, idx) => (
                          <li
                            key={`ex-${idx}`}
                            className={`flex items-start gap-2.5 ${
                              isPopular || isAnnual ? "text-white/40" : "text-slate-400"
                            }`}
                          >
                            <X className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                            <span className="line-through">{item}</span>
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>

                {/* Primary CTA Button */}
                <div>
                  <Link
                    href={isAnnual ? "/contact" : "/contact"}
                    className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm text-center flex items-center justify-center gap-2 btn-pressable group transition-all duration-200 ${
                      isAnnual
                        ? "bg-[#D9252A] hover:bg-[#B91C1C] text-white shadow-lg shadow-[#D9252A]/30 active:scale-98"
                        : isPopular
                        ? "bg-[#D9252A] hover:bg-[#B91C1C] text-white shadow-lg shadow-[#D9252A]/30 active:scale-98"
                        : "bg-[#1B3B8B] hover:bg-[#142C69] text-white shadow-sm active:scale-98"
                    }`}
                  >
                    <span>{tier.ctaText}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Quote Notice */}
        <div className="mt-12 p-6 rounded-2xl bg-[#F0F4FA] border border-[#1B3B8B]/20 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="text-sm font-bold text-[#0F1E36] mb-1">
              Need a Custom Scope for Commercial or Large Facilities?
            </h4>
            <p className="text-xs text-slate-600">
              We provide free on-site consultations for corporate offices, warehouses, and apartment residences.
            </p>
          </div>
          <Link
            href="/#contact"
            className="shrink-0 px-5 py-2.5 rounded-xl font-bold text-xs text-white bg-[#1B3B8B] hover:bg-[#142C69] shadow-xs"
          >
            Request Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
