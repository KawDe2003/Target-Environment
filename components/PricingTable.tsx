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
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8FAFC] text-[#0F2557] text-xs font-bold mb-3 border border-[#E2E8F0]">
            <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
            <span>Service Packages &amp; Scope</span>
          </div>
          <h2 className="fluid-h2 font-black text-[#0B1B3D] tracking-tight">
            Compare Cleaning Tiers &amp; Service Inclusions
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Choose the cleaning tier that matches your property size and scope. We provide itemized quotations customized to your layout with zero advance fees.
          </p>

          {/* Professional transparency disclaimer */}
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F2557] text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
            <span>All packages are custom quoted following assessment • Free on-site inspection</span>
          </div>
        </div>

        {/* Pricing Tier Cards - Horizontal Snap Scroll on Mobile (<768px), Grid on Tablet & Desktop */}
        <div className="flex md:grid md:grid-cols-2 xl:grid-cols-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-4 sm:gap-6 pb-4 -mx-4 px-4 md:mx-0 md:px-0 no-scrollbar items-stretch pt-4">
          {PRICING_TIERS.map((tier) => {
            const isPopular = tier.popular;
            const isAnnual = tier.id === "essential-annual";
            const isElite = tier.id === "deep-sanitization";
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
                className={`relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl transition-all duration-300 card-hover-lift w-[84vw] sm:w-[70vw] md:w-auto shrink-0 snap-center ${
                  isAnnual
                    ? "bg-[#0B1B3D] !text-white shadow-2xl ring-2 ring-[#DC2626]/40 border-2 border-slate-700"
                    : isPopular
                    ? "bg-[#0F2557] !text-white shadow-2xl ring-4 ring-[#0F2557]/20 transform lg:-translate-y-2 border-2 border-[#0F2557]"
                    : isElite
                    ? "bg-white border-2 border-[#E2E8F0] text-[#0B1B3D] shadow-md hover:border-[#0F2557]/40"
                    : "bg-white border-2 border-[#E2E8F0] text-[#0B1B3D] hover:border-[#0F2557]/40 shadow-sm"
                }`}
              >
                {/* Badges for all 4 tiers */}
                <div
                  className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[11px] font-black tracking-wider uppercase shadow-md whitespace-nowrap ${
                    isAnnual
                      ? "bg-[#DC2626] text-white ring-2 ring-white/20"
                      : isPopular
                      ? "bg-[#DC2626] text-white animate-pulse-subtle ring-2 ring-white/20"
                      : isElite
                      ? "bg-[#0F2557] text-white"
                      : "bg-[#F8FAFC] text-[#0F2557] border border-[#E2E8F0]"
                  }`}
                >
                  {badgeLabel}
                </div>

                <div>
                  {/* Tier Title & Tagline */}
                  <div className="mb-6 pt-2">
                    <h3
                      className={`text-xl font-black font-heading mb-1 ${
                        isPopular || isAnnual ? "text-white" : "text-[#0B1B3D]"
                      }`}
                    >
                      {tier.name}
                    </h3>
                    <p
                      className={`text-xs ${
                        isAnnual ? "text-slate-200" : isPopular ? "text-[#E2EAF8]" : "text-slate-500"
                      }`}
                    >
                      {tier.tagline}
                    </p>
                  </div>

                  {/* Quotation Scope Block */}
                  <div className="mb-6 pb-6 border-b border-slate-200/40">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider block mb-1 ${
                        isPopular || isAnnual ? "text-slate-200" : "text-slate-500"
                      }`}
                    >
                      Quotation Type
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span
                        className={`font-black font-heading ${
                          isAnnual ? "text-2xl sm:text-3xl text-white" : isPopular ? "text-2xl sm:text-3xl text-white" : "text-2xl sm:text-3xl text-[#0B1B3D]"
                        }`}
                      >
                        {tier.startingPrice}
                      </span>
                    </div>
                    <span
                      className={`text-xs mt-1.5 block font-bold ${
                        isAnnual ? "text-slate-300" : isPopular ? "text-slate-200" : "text-[#0F2557]"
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
                        : "bg-[#F8FAFC] text-[#0B1B3D] border border-[#E2E8F0]"
                    }`}
                  >
                    <strong className={isPopular || isAnnual ? "text-white" : "text-[#0F2557]"}>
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
                              isAnnual ? "text-[#4ADE80]" : isPopular ? "text-[#93C5FD]" : "text-[#16A34A]"
                            }`}
                          />
                          <span
                            className={isPopular || isAnnual ? "text-white font-medium" : "text-[#0B1B3D]"}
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
                              isPopular || isAnnual ? "text-slate-300" : "text-slate-500"
                            }`}
                          >
                            <X className={`w-5 h-5 shrink-0 mt-0.5 ${isPopular || isAnnual ? "text-slate-400" : "text-slate-400"}`} />
                            <span className="line-through opacity-85">{item}</span>
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>

                {/* Primary CTA Button */}
                <div>
                  <Link
                    href={`/contact?tier=${encodeURIComponent(tier.id)}#quote`}
                    className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm text-center flex items-center justify-center gap-2 btn-pressable group transition-all duration-200 active:scale-95 ${
                      isAnnual
                        ? "bg-[#DC2626] hover:bg-[#B91C1C] text-white shadow-lg shadow-[#DC2626]/30 btn-shine"
                        : isPopular
                        ? "bg-[#DC2626] hover:bg-[#B91C1C] text-white shadow-lg shadow-[#DC2626]/30 btn-shine"
                        : "bg-[#0F2557] hover:bg-[#0B1B3D] text-white shadow-sm"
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

        {/* Side-by-Side Detailed Package Comparison Matrix */}
        <div className="mt-16 pt-12 border-t border-slate-200">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-black uppercase tracking-wider text-[#DC2626] block mb-2">
              Feature-by-Feature Matrix
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-[#0B1B3D] font-heading">
              Side-by-Side Package Feature Comparison
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Direct comparison of inclusions, equipment, and supervision across all four service tiers.
            </p>
          </div>

          {/* Mobile Swipe Hint */}
          <div className="flex items-center justify-end md:hidden text-[11px] font-bold text-slate-600 mb-2 gap-1">
            <span>Swipe table →</span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm bg-white">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[#0F2557]">
                  <th className="sticky left-0 bg-slate-50 z-20 shadow-[2px_0_6px_rgba(0,0,0,0.04)] p-3 sm:p-4 font-black uppercase tracking-wider text-[10px] sm:text-xs w-[140px] sm:w-[220px] md:w-auto max-w-[140px] sm:max-w-[220px] md:max-w-none">Cleaning Feature &amp; Scope</th>
                  <th className="p-4 font-bold text-center">Basic Refresh</th>
                  <th className="p-4 font-bold text-center bg-blue-50/50 text-[#0F2557]">Comprehensive Deep</th>
                  <th className="p-4 font-bold text-center">Elite Sanitization</th>
                  <th className="p-4 font-bold text-center bg-slate-100">Annual Contract</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-[#0B1B3D]">
                <tr>
                  <td className="sticky left-0 bg-white z-10 shadow-[2px_0_6px_rgba(0,0,0,0.04)] p-3 sm:p-4 font-semibold text-slate-800 max-w-[140px] sm:max-w-[220px] md:max-w-none leading-snug">High-power HEPA vacuuming &amp; dusting</td>
                  <td className="p-4 text-center text-[#16A34A] font-bold"><Check className="w-4 h-4 mx-auto inline" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold bg-blue-50/20"><Check className="w-4 h-4 mx-auto inline" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold"><Check className="w-4 h-4 mx-auto inline" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold bg-slate-50"><Check className="w-4 h-4 mx-auto inline" /></td>
                </tr>
                <tr>
                  <td className="sticky left-0 bg-white z-10 shadow-[2px_0_6px_rgba(0,0,0,0.04)] p-3 sm:p-4 font-semibold text-slate-800 max-w-[140px] sm:max-w-[220px] md:max-w-none leading-snug">Biodegradable wet floor mopping</td>
                  <td className="p-4 text-center text-[#16A34A] font-bold"><Check className="w-4 h-4 mx-auto inline" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold bg-blue-50/20"><Check className="w-4 h-4 mx-auto inline" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold"><Check className="w-4 h-4 mx-auto inline" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold bg-slate-50"><Check className="w-4 h-4 mx-auto inline" /></td>
                </tr>
                <tr>
                  <td className="sticky left-0 bg-white z-10 shadow-[2px_0_6px_rgba(0,0,0,0.04)] p-3 sm:p-4 font-semibold text-slate-800 max-w-[140px] sm:max-w-[220px] md:max-w-none leading-snug">Kitchen stove &amp; exhaust hood degreasing</td>
                  <td className="p-4 text-center text-slate-500 font-bold"><X className="w-4 h-4 mx-auto inline text-slate-500" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold bg-blue-50/20"><Check className="w-4 h-4 mx-auto inline" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold"><Check className="w-4 h-4 mx-auto inline" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold bg-slate-50"><Check className="w-4 h-4 mx-auto inline" /></td>
                </tr>
                <tr>
                  <td className="sticky left-0 bg-white z-10 shadow-[2px_0_6px_rgba(0,0,0,0.04)] p-3 sm:p-4 font-semibold text-slate-800 max-w-[140px] sm:max-w-[220px] md:max-w-none leading-snug">Bathroom tile descaling &amp; limescale scrub</td>
                  <td className="p-4 text-center text-slate-500 font-bold"><X className="w-4 h-4 mx-auto inline text-slate-500" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold bg-blue-50/20"><Check className="w-4 h-4 mx-auto inline" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold"><Check className="w-4 h-4 mx-auto inline" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold bg-slate-50"><Check className="w-4 h-4 mx-auto inline" /></td>
                </tr>
                <tr>
                  <td className="sticky left-0 bg-white z-10 shadow-[2px_0_6px_rgba(0,0,0,0.04)] p-3 sm:p-4 font-semibold text-slate-800 max-w-[140px] sm:max-w-[220px] md:max-w-none leading-snug">Interior window &amp; glass panel detailing</td>
                  <td className="p-4 text-center text-slate-500 font-bold"><X className="w-4 h-4 mx-auto inline text-slate-500" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold bg-blue-50/20"><Check className="w-4 h-4 mx-auto inline" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold"><Check className="w-4 h-4 mx-auto inline" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold bg-slate-50"><Check className="w-4 h-4 mx-auto inline" /></td>
                </tr>
                <tr>
                  <td className="sticky left-0 bg-white z-10 shadow-[2px_0_6px_rgba(0,0,0,0.04)] p-3 sm:p-4 font-semibold text-slate-800 max-w-[140px] sm:max-w-[220px] md:max-w-none leading-snug">Hospital-grade ULV fogging / disinfection</td>
                  <td className="p-4 text-center text-slate-500 font-bold"><X className="w-4 h-4 mx-auto inline text-slate-500" /></td>
                  <td className="p-4 text-center text-slate-500 font-bold bg-blue-50/20"><X className="w-4 h-4 mx-auto inline text-slate-500" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold"><Check className="w-4 h-4 mx-auto inline" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold bg-slate-50"><Check className="w-4 h-4 mx-auto inline" /></td>
                </tr>
                <tr>
                  <td className="sticky left-0 bg-white z-10 shadow-[2px_0_6px_rgba(0,0,0,0.04)] p-3 sm:p-4 font-semibold text-slate-800 max-w-[140px] sm:max-w-[220px] md:max-w-none leading-snug">Dedicated on-site supervisor inspection</td>
                  <td className="p-4 text-center text-slate-500 font-bold"><X className="w-4 h-4 mx-auto inline text-slate-500" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold bg-blue-50/20"><Check className="w-4 h-4 mx-auto inline" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold"><Check className="w-4 h-4 mx-auto inline" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold bg-slate-50"><Check className="w-4 h-4 mx-auto inline" /></td>
                </tr>
                <tr>
                  <td className="sticky left-0 bg-white z-10 shadow-[2px_0_6px_rgba(0,0,0,0.04)] p-3 sm:p-4 font-semibold text-slate-800 max-w-[140px] sm:max-w-[220px] md:max-w-none leading-snug">Free 24-hour supervisor re-clean promise</td>
                  <td className="p-4 text-center text-[#16A34A] font-bold"><Check className="w-4 h-4 mx-auto inline" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold bg-blue-50/20"><Check className="w-4 h-4 mx-auto inline" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold"><Check className="w-4 h-4 mx-auto inline" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold bg-slate-50"><Check className="w-4 h-4 mx-auto inline" /></td>
                </tr>
                <tr>
                  <td className="sticky left-0 bg-white z-10 shadow-[2px_0_6px_rgba(0,0,0,0.04)] p-3 sm:p-4 font-semibold text-slate-800 max-w-[140px] sm:max-w-[220px] md:max-w-none leading-snug">Police-cleared permanent uniformed crew</td>
                  <td className="p-4 text-center text-[#16A34A] font-bold"><Check className="w-4 h-4 mx-auto inline" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold bg-blue-50/20"><Check className="w-4 h-4 mx-auto inline" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold"><Check className="w-4 h-4 mx-auto inline" /></td>
                  <td className="p-4 text-center text-[#16A34A] font-bold bg-slate-50"><Check className="w-4 h-4 mx-auto inline" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Custom Quote Notice */}
        <div className="mt-12 p-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h3 className="text-sm font-bold text-[#0B1B3D] mb-1">
              Need a Custom Scope for Commercial or Large Facilities?
            </h3>
            <p className="text-xs text-slate-600">
              We provide free on-site consultations for corporate offices, warehouses, and apartment residences.
            </p>
          </div>
          <Link
            href="/contact#quote"
            className="shrink-0 min-h-[44px] flex items-center justify-center px-5 py-2.5 rounded-xl font-bold text-xs text-white bg-[#0F2557] hover:bg-[#0B1B3D] shadow-xs"
          >
            Request Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
