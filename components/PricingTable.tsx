import React from "react";
import Link from "next/link";
import { Check, X, ArrowRight } from "@/components/icons";
import { PRICING_TIERS, SITE_CONFIG } from "@/lib/config";

interface PricingTableProps {
  isFullPage?: boolean;
}

export default function PricingTable({ isFullPage = false }: PricingTableProps) {
  return (
    <section className="py-16 md:py-24 bg-white scroll-mt-20" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (No Eyebrow) */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="fluid-h2 font-extrabold text-[#1C2B2A] tracking-tight">
            Transparent Rates in Sri Lankan Rupees (LKR)
          </h2>
          <p className="mt-3 text-base text-[#1C2B2A]/80 leading-relaxed">
            Choose the cleaning tier that matches your property size and cleaning requirements.
          </p>

          {/* Prompt Item 6: Clearly labeled draft pricing banner */}
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-300 text-amber-900 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span>{SITE_CONFIG.draftPricingNotice}</span>
          </div>
        </div>

        {/* 3 Tier Cards: Distinct Bordered & Elevated Treatment (Prompt Item 17) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-4">
          {PRICING_TIERS.map((tier) => {
            const isPopular = tier.popular;

            return (
              <div
                key={tier.id}
                className={`relative flex flex-col justify-between p-8 rounded-3xl transition-all duration-300 card-hover-lift ${
                  isPopular
                    ? "bg-[#0B5351] text-white shadow-2xl ring-4 ring-[#0B5351]/20 transform lg:-translate-y-2 border-2 border-[#0B5351]"
                    : "bg-white border-2 border-slate-200 text-[#1C2B2A] hover:border-[#0B5351]/40 shadow-sm"
                }`}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#F2A341] text-[#1C2B2A] px-4 py-1 rounded-full text-xs font-extrabold tracking-wider uppercase shadow-md animate-pulse-subtle">
                    Most Popular in Colombo
                  </div>
                )}

                <div>
                  {/* Tier Title & Tagline */}
                  <div className="mb-6">
                    <h3
                      className={`text-xl font-bold font-heading mb-1 ${
                        isPopular ? "text-white" : "text-[#1C2B2A]"
                      }`}
                    >
                      {tier.name}
                    </h3>
                    <p
                      className={`text-xs ${
                        isPopular ? "text-[#EAF6F2]/80" : "text-slate-500"
                      }`}
                    >
                      {tier.tagline}
                    </p>
                  </div>

                  {/* Price Block */}
                  <div className="mb-6 pb-6 border-b border-slate-200/40">
                    <span className={`text-xs font-bold uppercase tracking-wider block mb-1 ${isPopular ? "text-[#EAF6F2]/70" : "text-slate-400"}`}>
                      Draft Starting Rate
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl sm:text-4xl font-extrabold font-heading">
                        {tier.startingPrice}
                      </span>
                    </div>
                    <span
                      className={`text-xs mt-1 block font-medium ${
                        isPopular ? "text-[#EAF6F2]" : "text-[#0B5351]"
                      }`}
                    >
                      {tier.frequency}
                    </span>
                  </div>

                  {/* Ideal For */}
                  <div
                    className={`p-3 rounded-xl mb-6 text-xs leading-relaxed ${
                      isPopular ? "bg-white/10 text-[#EAF6F2]" : "bg-[#EAF6F2] text-[#1C2B2A]"
                    }`}
                  >
                    <strong className={isPopular ? "text-white" : "text-[#0B5351]"}>
                      Best for:
                    </strong>{" "}
                    {tier.idealFor}
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider block ${
                        isPopular ? "text-[#EAF6F2]/80" : "text-slate-700"
                      }`}
                    >
                      Included in Scope:
                    </span>
                    <ul className="space-y-2.5 text-xs">
                      {tier.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <Check className={`w-4 h-4 shrink-0 mt-0.5 ${isPopular ? "text-[#F2A341]" : "text-[#3E8E5A]"}`} />
                          <span
                            className={isPopular ? "text-white/95" : "text-[#1C2B2A]"}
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
                            <X className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                            <span className="line-through">{item}</span>
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>

                {/* Primary CTA Button: Sun-Gold Accent on popular, clean teal on others */}
                <div>
                  <Link
                    href={`/pricing?tier=${tier.id}`}
                    className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm text-center flex items-center justify-center gap-2 btn-pressable group transition-all duration-200 ${
                      isPopular
                        ? "bg-[#F2A341] hover:bg-[#D98C2E] text-[#1C2B2A] shadow-lg shadow-[#F2A341]/20 active:scale-98"
                        : "bg-[#0B5351] hover:bg-[#083E3D] text-white shadow-sm active:scale-98"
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
        <div className="mt-12 p-6 rounded-2xl bg-[#EAF6F2] border border-[#0B5351]/20 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="text-sm font-bold text-[#1C2B2A] mb-1">
              Need a Custom Scope for Commercial or Large Spaces?
            </h4>
            <p className="text-xs text-slate-600">
              We provide free on-site consultations for corporate offices, warehouses, and apartment residences.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 px-5 py-2.5 rounded-xl font-bold text-xs text-white bg-[#0B5351] hover:bg-[#083E3D] shadow-xs"
          >
            Request Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
