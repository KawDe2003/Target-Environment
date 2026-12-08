import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { PRICING_TIERS, SITE_CONFIG } from "@/lib/config";
import PageHeader from "@/components/site/PageHeader";
import CTABand from "@/components/site/CTABand";

export const metadata: Metadata = {
  title: "Service Packages & Quotation",
  description:
    "Compare Target Environmental Services cleaning tiers and request a custom quotation in Colombo. Zero advance fees.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Packages & Scope"
        title="Service Packages & Custom Quotations"
        description={SITE_CONFIG.pricingDisclaimer}
      />

      <section className="py-16 bg-white">
        <div className="container-x">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {PRICING_TIERS.map((tier) => {
              const isHighlighted = Boolean(tier.popular);
              return (
                <div
                  key={tier.id}
                  className={`flex flex-col justify-between rounded-2xl p-6 border transition-shadow ${
                    isHighlighted
                      ? "bg-teal text-white border-teal shadow-lg"
                      : "bg-white text-ink border-slate-200"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h2
                        className={`font-heading text-lg font-bold ${
                          isHighlighted ? "text-white" : "text-ink"
                        }`}
                      >
                        {tier.name}
                      </h2>
                      {isHighlighted && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-gold text-ink">
                          Popular
                        </span>
                      )}
                    </div>

                    <p
                      className={`text-xs mb-4 ${
                        isHighlighted ? "text-white/80" : "text-ink-muted"
                      }`}
                    >
                      {tier.tagline}
                    </p>

                    <div
                      className={`py-3 border-y mb-4 ${
                        isHighlighted ? "border-white/15" : "border-slate-100"
                      }`}
                    >
                      <div
                        className={`font-heading text-xl font-bold ${
                          isHighlighted ? "text-gold" : "text-teal"
                        }`}
                      >
                        {tier.startingPrice}
                      </div>
                      <div
                        className={`text-xs mt-1 ${
                          isHighlighted ? "text-white/80" : "text-ink-muted"
                        }`}
                      >
                        {tier.frequency}
                      </div>
                    </div>

                    <ul className="space-y-2.5 text-xs mb-6">
                      {tier.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isHighlighted ? "text-gold" : "text-leaf"
                            }`}
                            aria-hidden="true"
                          />
                          <span className={isHighlighted ? "text-white/90" : "text-ink-muted"}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/contact?tier=${encodeURIComponent(tier.id)}#quote`}
                    className={isHighlighted ? "btn-gold w-full" : "btn-ghost w-full"}
                  >
                    <span>{tier.ctaText}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-center text-xs text-ink-muted">
            {SITE_CONFIG.pricingDisclaimer}. Free on-site assessment across Colombo 1–15.
          </p>
        </div>
      </section>

      <CTABand />
    </main>
  );
}
