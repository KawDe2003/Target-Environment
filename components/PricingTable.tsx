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

          {/* Clearly labeled draft pricing banner */}
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span>{SITE_CONFIG.draftPricingNotice}</span>
          </div>
        </div>

        {/* 3 Tier Cards: Distinct Bordered & Elevated Treatment */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-4">
          {PRICING_TIERS.map((tier) => {
            const isPopular = tier.popular;

            return (
              <div
                key={tier.id}
                className={`relative flex flex-col justify-between p-8 rounded-3xl transition-all duration-300 card-hover-lift ${
                  isPopular
                    ? "bg-[#1B3B8B] text-white shadow-2xl ring-4 ring-[#1B3B8B]/20 transform lg:-translate-y-2 border-2 border-[#1B3B8B]"
                    : "bg-white border-2 border-slate-200 text-[#0F1E36] hover:border-[#1B3B8B]/40 shadow-sm"
                }`}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#D9252A] text-white px-4 py-1 rounded-full text-xs font-black tracking-wider uppercase shadow-md animate-pulse-subtle">
                    Most Popular in Colombo
                  </div>
                )}

                <div>
                  {/* Tier Title & Tagline */}
                  <div className="mb-6">
                    <h3
                      className={`text-xl font-bold font-heading mb-1 ${
                        isPopular ? "text-white" : "text-[#0F1E36]"
                      }`}
                    >
                      {tier.name}
                    </h3>
                    <p
                      className={`text-xs ${
                        isPopular ? "text-[#E2EAF8]" : "text-slate-500"
                      }`}
                    >
                      {tier.tagline}
                    </p>
                  </div>

                  {/* Price Block */}
                  <div className="mb-6 pb-6 border-b border-slate-200/40">
                    <span className={`text-xs font-bold uppercase tracking-wider block mb-1 ${isPopular ? "text-[#E2EAF8]/80" : "text-slate-400"}`}>
                      Draft Starting Rate
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl sm:text-4xl font-black font-heading">
                        {tier.startingPrice}
                      </span>
                    </div>
                    <span
                      className={`text-xs mt-1 block font-bold ${
                        isPopular ? "text-[#93C5FD]" : "text-[#1B3B8B]"
                      }`}
                    >
                      {tier.frequency}
                    </span>
                  </div>

                  {/* Ideal For */}
                  <div
                    className={`p-3.5 rounded-xl mb-6 text-xs leading-relaxed ${
                      isPopular ? "bg-white/10 text-[#E2EAF8]" : "bg-[#F0F4FA] text-[#0F1E36]"
                    }`}
                  >
                    <strong className={isPopular ? "text-white" : "text-[#1B3B8B]"}>
                      Best for:
                    </strong>{" "}
                    {tier.idealFor}
                  </div>

                  {/* Features List with Larger Icons */}
                  <div className="space-y-3 mb-8">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider block ${
                        isPopular ? "text-[#E2EAF8]/80" : "text-slate-700"
                      }`}
                    >
                      Included in Scope:
                    </span>
                    <ul className="space-y-3 text-xs sm:text-sm">
                      {tier.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <Check className={`w-5 h-5 shrink-0 mt-0.5 ${isPopular ? "text-[#93C5FD]" : "text-[#22C55E]"}`} />
                          <span
                            className={isPopular ? "text-white/95" : "text-[#0F1E36]"}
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
                              isPopular ? "text-white/40" : "text-slate-400"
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
                    href="/#contact"
                    className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm text-center flex items-center justify-center gap-2 btn-pressable group transition-all duration-200 ${
                      isPopular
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
