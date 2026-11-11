import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Leaf, HeartHandshake, CheckCircle2, Sparkles, MapPin, Users, Award, ArrowRight, Zap } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About Us | Target Environment Services & Target Fitness Cleaning",
  description:
    "Learn about Target Environment Services. Founded by Mr. Sidath Rathnayake in Kotahena, Colombo. Official hygiene partner of Target Fitness and leader in eco-friendly residential and commercial cleaning.",
};

export default function AboutPage() {
  const { owner, brandNetwork } = SITE_CONFIG;

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-teal-50 to-white py-16 md:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-100/70 text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-4 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>Leadership &amp; Heritage</span>
          </div>
          <h1 className="fluid-h1 font-extrabold text-[#0F172A] tracking-tight max-w-4xl mx-auto">
            Clean Spaces for Healthy Colombo Communities
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Founded by <strong className="text-slate-900">{owner.name}</strong>, Target Environment Services combines hospital-grade non-toxic formulations with vetted, uniformed specialists across Colombo.
          </p>
        </div>
      </section>

      {/* Founder Spotlight: Mr. Sidath Rathnayake */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-teal-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              {/* Founder Image / Visual Badge */}
              <div className="lg:col-span-4 flex flex-col items-center text-center">
                <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-3xl overflow-hidden border-4 border-teal-500/30 shadow-2xl bg-slate-800 flex items-center justify-center">
                  <Image
                    src="/images/sidath-rathnayake-owner.jpg"
                    alt="Mr. Sidath Rathnayake - Founder & Managing Director"
                    width={224}
                    height={224}
                    className="w-full h-full object-cover"
                    priority
                  />
                </div>
                <div className="mt-4">
                  <h3 className="text-xl font-extrabold text-white font-heading">
                    {owner.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#22C55E]">
                    {owner.title}
                  </p>
                  <span className="text-[11px] text-slate-400 block mt-0.5">
                    Target Environment Services
                  </span>
                </div>
              </div>

              {/* Founder Message & Bio */}
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-900/60 border border-teal-500/30 text-teal-300 text-xs font-bold uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5 text-[#22C55E]" />
                  <span>Founder&apos;s Message</span>
                </div>

                <blockquote className="text-lg sm:text-xl text-teal-50 font-medium leading-relaxed italic border-l-4 border-[#22C55E] pl-4 my-3">
                  &ldquo;{owner.quote}&rdquo;
                </blockquote>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Under the stewardship of Mr. Sidath Rathnayake, Target Environment Services was created to solve a persistent issue in Sri Lanka&apos;s cleaning industry: the overuse of dangerous caustic chemicals and day-rate subcontractors with no accountability.
                </p>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  By instituting strict background vetting, permanent employment, full insurance protection, and biodegradable botanical detergents, Mr. Rathnayake has built a service trusted by Colombo&apos;s top residential complexes, commercial directors, and wellness leaders like Target Fitness.
                </p>

                <div className="pt-2 flex flex-wrap gap-4 text-xs text-slate-300">
                  <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
                    <span>Permanent Vetted Staff</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488]" />
                    <span>Kotahena Operations HQ</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#F59E0B]" />
                    <span>Hospital-Grade Eco Formulations</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Fitness Brand Affiliation & Specialty Division */}
      <section className="py-16 bg-slate-100 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-wider">
                  <Zap className="w-3.5 h-3.5 text-[#F59E0B]" />
                  <span>Specialized Division</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] font-heading">
                  {brandNetwork.fitnessDivision.name}
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {brandNetwork.fitnessDivision.description}
                </p>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Sweat acids, high-touch metal weights, and rubber flooring in athletic environments create ideal breeding conditions for bacterial pathogens and lingering odors. Our specialized Target Fitness division applies non-corrosive, botanical disinfectants designed to keep gym members safe without degrading premium equipment or rubber finishes.
                </p>

                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href="/services#gym-fitness-cleaning"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-slate-900 bg-[#F59E0B] hover:bg-[#D97706] shadow-sm transition-all"
                  >
                    <span>View Gym Sanitization Scope</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href="/pricing"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 transition-all"
                  >
                    <span>Request Facility Quote</span>
                  </Link>
                </div>
              </div>

              {/* Visual Card */}
              <div className="lg:col-span-4">
                <div className="rounded-2xl overflow-hidden shadow-xl border-2 border-slate-200 bg-slate-900 relative aspect-[4/3]">
                  <Image
                    src="/images/target-fitness-cleaning.jpg"
                    alt="Target Fitness Cleaning Service - Professional Gym Equipment Sanitization in Colombo"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent flex flex-col justify-end p-4 text-white">
                    <span className="text-xs uppercase font-extrabold tracking-wider text-[#22C55E]">
                      Target Fitness Partner
                    </span>
                    <span className="text-sm font-bold">
                      Zero Sweat Acid &amp; Bacterial Residue
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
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
                  Target Environment Services was founded in Kotahena with a straightforward conviction: Colombo homes, high-rise residencies, and corporate workspaces deserve reliable, hospital-grade cleaning that respects human health and Sri Lanka&apos;s tropical environment.
                </p>
                <p>
                  Today, from our central dispatch base in Kotahena, our teams serve hundreds of apartment owners, corporate headquarters, and commercial centers across Colombo 1 through 15 and surrounding suburbs.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200 text-xs text-teal-950 flex items-start gap-3">
                <span className="font-bold shrink-0 bg-[#0D9488] text-white px-2 py-0.5 rounded">
                  Leadership
                </span>
                <p>
                  Managed directly by <strong>Mr. Sidath Rathnayake</strong> and a senior team of vetted Colombo facility supervisors.
                </p>
              </div>
            </div>

            {/* Right Pillars Box */}
            <div className="lg:col-span-6">
              <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl relative overflow-hidden">
                <h3 className="text-xl font-bold font-heading mb-6 flex items-center gap-2">
                  <Leaf className="w-5 h-5 text-[#22C55E]" />
                  <span>Our Four Core Pillars</span>
                </h3>

                <div className="space-y-6 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-teal-800/60 text-[#22C55E] flex items-center justify-center shrink-0 font-bold">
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
                    <div className="w-8 h-8 rounded-lg bg-teal-800/60 text-[#0D9488] flex items-center justify-center shrink-0 font-bold">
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
                    <div className="w-8 h-8 rounded-lg bg-teal-800/60 text-[#F59E0B] flex items-center justify-center shrink-0 font-bold">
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
                    <div className="w-8 h-8 rounded-lg bg-teal-800/60 text-[#22C55E] flex items-center justify-center shrink-0 font-bold">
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

      {/* Hospitality Grade Equipment Section */}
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
