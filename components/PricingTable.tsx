import React from "react";
import Link from "next/link";
import { Check, X, Sparkles, ArrowRight } from "@/components/icons";
import { PRICING_TIERS } from "@/lib/config";

interface PricingTableProps {
  isFullPage?: boolean;
}

export default function PricingTable({ isFullPage = false }: PricingTableProps) {
  return (
    <section className="py-16 md:py-24 bg-white" id="pricing-tiers">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>Honest &amp; Transparent Rates</span>
          </div>
          <h2 className="fluid-h2 font-extrabold text-[#0F172A] tracking-tight">
            Transparent Pricing in Sri Lankan Rupees (LKR)
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Choose the cleaning tier that matches your property size and cleanliness goal. All packages include equipment, eco-safe detergents, and our 24h satisfaction guarantee.
          </p>
        </div>

        {/* 3 Tier Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const isPopular = tier.popular;

            return (
              <div
                key={tier.id}
                className={`relative flex flex-col justify-between p-7 sm:p-8 rounded-3xl transition-all duration-300 ${
                  isPopular
                    ? "bg-slate-900 text-white shadow-2xl ring-2 ring-[#0D9488] transform lg:-translate-y-2"
                    : "bg-slate-50 border border-slate-200 text-slate-900 hover:shadow-xl"
                }`}
              >
                {/* Popular Pill */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#0D9488] text-white px-4 py-1 rounded-full text-xs font-extrabold tracking-wider uppercase shadow-md flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#22C55E]" />
                    <span>Most Popular in Colombo</span>
                  </div>
                )}

                <div>
                  {/* Tier Title & Tagline */}
                  <div className="mb-6">
                    <h3
                      className={`text-xl font-bold font-heading mb-1 ${
                        isPopular ? "text-white" : "text-[#0F172A]"
                      }`}
                    >
                      {tier.name}
                    </h3>
                    <p
                      className={`text-xs ${
                        isPopular ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {tier.tagline}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="mb-6 pb-6 border-b border-slate-200/40">
                    <span className="text-xs font-bold uppercase tracking-wider block text-slate-400 mb-1">
                      Starting From
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl sm:text-4xl font-extrabold font-heading">
                        {tier.startingPrice}
                      </span>
                    </div>
                    <span
                      className={`text-xs mt-1 block ${
                        isPopular ? "text-teal-300" : "text-teal-700"
                      }`}
                    >
                      {tier.frequency}
                    </span>
                  </div>

                  {/* Ideal For */}
                  <div
                    className={`p-3 rounded-xl mb-6 text-xs leading-relaxed ${
                      isPopular ? "bg-slate-800 text-slate-300" : "bg-white text-slate-600 border border-slate-200/60"
                    }`}
                  >
                    <strong className={isPopular ? "text-white" : "text-slate-900"}>
                      Best for:
                    </strong>{" "}
                    {tier.idealFor}
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider block ${
                        isPopular ? "text-slate-300" : "text-slate-700"
                      }`}
                    >
                      What&apos;s Included:
                    </span>
                    <ul className="space-y-2 text-xs">
                      {tier.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                          <span
                            className={isPopular ? "text-slate-200" : "text-slate-700"}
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
                              isPopular ? "text-slate-500" : "text-slate-400"
                            }`}
                          >
                            <X className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                            <span className="line-through">{item}</span>
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>

                {/* CTA Action */}
                <div>
                  <Link
                    href={`/pricing?tier=${tier.id}`}
                    className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm text-center flex items-center justify-center gap-2 transition-all ${
                      isPopular
                        ? "bg-[#F59E0B] hover:bg-[#D97706] text-slate-900 shadow-lg shadow-amber-500/20"
                        : "bg-[#0D9488] hover:bg-[#0F766E] text-white shadow-sm"
                    }`}
                  >
                    <span>{tier.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pricing Guarantee Note */}
        <div className="mt-12 p-6 rounded-2xl bg-teal-50 border border-teal-200/80 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="text-sm font-bold text-teal-950 mb-1">
              Need a Customized Quote for Commercial or Large Spaces?
            </h4>
            <p className="text-xs text-teal-800">
              We provide free on-site inspections for offices, warehouses, clinics, and luxury residencies.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 px-5 py-2.5 rounded-xl font-bold text-xs text-slate-900 bg-[#F59E0B] hover:bg-[#D97706] shadow-xs"
          >
            Get Custom Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
