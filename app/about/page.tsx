import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Leaf, HeartHandshake, CheckCircle2, Sparkles, MapPin, Users, Award, ArrowRight } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About Us | Colombo's Eco-Friendly Cleaning Specialists",
  description:
    "Learn about Target Environment Services. Founded in Kotahena, Colombo, dedicated to non-toxic cleaning, police-vetted staff, and reliable commercial and residential maintenance.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-teal-50 to-white py-16 md:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100/70 text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>Our Heritage &amp; Mission</span>
          </div>
          <h1 className="fluid-h1 font-extrabold text-[#0F172A] tracking-tight max-w-4xl mx-auto">
            Clean Spaces for Healthy Colombo Communities
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Target Environment Services was established to eliminate the dangerous compromise between high cleanliness standards and harsh chemical exposure.
          </p>
        </div>
      </section>

      {/* Story & Philosophy Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#0D9488]">
                Our Origin in Kotahena
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] font-heading">
                A Modern Cleaning Standard Born in Colombo 13
              </h2>
              <div className="text-sm sm:text-base text-slate-600 space-y-4 leading-relaxed">
                <p>
                  Target Environment Services was founded with a straightforward conviction: Colombo homes and corporate workspaces deserve reliable, hospital-grade cleaning that respects human health and Sri Lanka&apos;s tropical environment.
                </p>
                <p>
                  For years, traditional cleaning services in Sri Lanka relied on aggressive industrial bleaches, noxious fumes, and untrained day laborers. We set out to redefine the experience by pairing certified botanical formulations with trained, permanent, uniformed professionals who treat every residence and office with utmost respect.
                </p>
                <p>
                  Today, from our operating hub in Kotahena, our teams serve hundreds of high-rise apartment owners, commercial directors, and family households spanning Colombo 1 through 15 and surrounding suburbs.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-3">
                <span className="font-bold shrink-0 bg-amber-400 text-slate-900 px-2 py-0.5 rounded">
                  Note
                </span>
                <p>
                  <strong>Business Owner Input Tag:</strong> {SITE_CONFIG.contact.establishedYear}. Milestone statistics and registration details are maintained in company records.
                </p>
              </div>
            </div>

            {/* Right Pillars Box */}
            <div className="lg:col-span-6">
              <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

                <h3 className="text-xl font-bold font-heading mb-6 flex items-center gap-2">
                  <Leaf className="w-5 h-5 text-[#22C55E]" />
                  <span>Our Four Core Pillars</span>
                </h3>

                <div className="space-y-6 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-teal-800/60 text-[#22C55E] flex items-center justify-center shrink-0">
                      1
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-0.5">Ecological Responsibility</h4>
                      <p className="text-slate-400 text-xs leading-relaxed">
                        100% biodegradable detergents that safeguard indoor air quality, pets, children, and our local waterways.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-teal-800/60 text-[#0D9488] flex items-center justify-center shrink-0">
                      2
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-0.5">Trust &amp; Vetted Personnel</h4>
                      <p className="text-slate-400 text-xs leading-relaxed">
                        Every team member undergoes thorough police background vetting, rigorous training, and is covered under full liability insurance.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-teal-800/60 text-[#F59E0B] flex items-center justify-center shrink-0">
                      3
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-0.5">Transparent LKR Rates</h4>
                      <p className="text-slate-400 text-xs leading-relaxed">
                        No surprise fees or extra mileage surcharges for standard Colombo districts. Honest work, upfront value.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-teal-800/60 text-[#22C55E] flex items-center justify-center shrink-0">
                      4
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-0.5">24h Satisfaction Re-Clean</h4>
                      <p className="text-slate-400 text-xs leading-relaxed">
                        If any corner doesn&apos;t meet your complete expectations, we re-clean it promptly without debate.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Equipment & Standards Grid */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="fluid-h2 font-extrabold text-[#0F172A] tracking-tight">
              Hospitality-Grade Equipment &amp; Protocol
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              We invest in professional gear so you don&apos;t have to supply a single mop or sponge.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#0D9488] flex items-center justify-center mb-4">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-slate-900 mb-2 font-heading">
                Multi-Stage HEPA Vacuums
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Industrial vacuum units capture 99.97% of fine dust mites, pet dander, and coastal pollen rather than blowing particles back into the room.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#22C55E] flex items-center justify-center mb-4">
                <Leaf className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-slate-900 mb-2 font-heading">
                Plant-Based Bio-Surfactants
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Natural enzymes that safely break down grease, protein stains, and hard-water lime without corrosive acids or noxious odors.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#F59E0B] flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-slate-900 mb-2 font-heading">
                Microfiber Color-Coded Cross-Barrier
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Strict color-coding prevents cross-contamination: red cloths strictly for toilets, blue for glass, green for kitchens.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-slate-900 bg-[#F59E0B] hover:bg-[#D97706] shadow-sm transition-all"
            >
              <span>Get Your Custom Cleaning Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
