import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Leaf, HeartHandshake, CheckCircle2, MapPin, Users, Award, ArrowRight } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";
import ClientContracts from "@/components/ClientContracts";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Target Environment Services. Based in Kotahena, Colombo. Eco-friendly residential, commercial, and deep cleaning services across Greater Colombo.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Header (No Eyebrow) */}
      <section className="bg-gradient-to-b from-[#EAF6F2] to-white py-16 md:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="fluid-h1 font-extrabold text-[#1C2B2A] tracking-tight max-w-4xl mx-auto">
            Clean Spaces for Healthy Colombo Communities
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#1C2B2A]/80 max-w-2xl mx-auto leading-relaxed">
            Target Environment Services combines thorough non-toxic formulations with vetted, uniformed specialists across Kotahena and Greater Colombo.
          </p>
        </div>
      </section>

      {/* Leadership Section: Verified Founder & Managing Director */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#EAF6F2]/50 rounded-3xl p-6 sm:p-10 border border-[#0B5351]/15 shadow-sm card-hover-lift animate-fade-in-up">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              {/* Founder Portrait */}
              <div className="shrink-0 w-full sm:w-72 md:w-80 group">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-md border-2 border-white transition-transform duration-300 group-hover:scale-101">
                  <Image
                    src={SITE_CONFIG.founder.image}
                    alt={SITE_CONFIG.founder.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    className="object-cover object-top"
                    priority
                  />
                  <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl pointer-events-none" />
                </div>
              </div>

              {/* Founder Bio & Details */}
              <div className="flex-1 text-center md:text-left space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B5351]/10 text-[#0B5351] text-xs font-semibold">
                  <Award className="w-3.5 h-3.5" />
                  <span>Leadership &amp; Founder</span>
                </div>

                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1C2B2A] font-heading">
                    {SITE_CONFIG.founder.name}
                  </h2>
                  <p className="text-sm font-semibold text-[#0B5351] mt-1">
                    {SITE_CONFIG.founder.role}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-[#1C2B2A]/80 leading-relaxed">
                  {SITE_CONFIG.founder.bio}
                </p>

                <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-3 text-xs text-[#1C2B2A]/85">
                  <div className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-[#3E8E5A]" />
                    <span>Kotahena Operations HQ</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-[#3E8E5A]" />
                    <span>Permanent Vetted Staff</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-[#3E8E5A]" />
                    <span>Eco-Safe Detergents</span>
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
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1C2B2A] font-heading">
                A Reliable Cleaning Service Born in Kotahena
              </h2>
              <div className="text-sm sm:text-base text-[#1C2B2A]/80 space-y-4 leading-relaxed">
                <p>
                  Target Environment Services was established in Kotahena to provide Colombo residences and commercial workspaces with dependable, eco-conscious cleaning solutions.
                </p>
                <p>
                  We prioritize health and environmental care by selecting biodegradable detergents and non-toxic sanitizing solutions that protect families, employees, and domestic pets.
                </p>
                <p>
                  Today, from our dispatch base in Colombo 13, our teams service residences, corporate offices, and commercial facilities across all 15 postal districts of Colombo and nearby Western Province suburbs.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#EAF6F2] border border-[#0B5351]/20 text-xs text-[#0B5351] flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0B5351] shrink-0 mt-0.5" />
                <p>
                  Central Operations &amp; Headquarters at No. 38, Jethawana Road, Colombo 14, with mobile dispatch units active throughout Colombo 1–15 and adjoining suburban zones.
                </p>
              </div>
            </div>

            {/* Core Values 4-Grid */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#EAF6F2]/40 border border-slate-200">
                <div className="w-10 h-10 rounded-xl bg-[#EAF6F2] text-[#0B5351] flex items-center justify-center mb-3">
                  <Leaf className="w-5 h-5 text-[#3E8E5A]" />
                </div>
                <h3 className="font-bold text-[#1C2B2A] text-sm mb-1">Eco-Conscious Formulations</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Certified biodegradable botanical detergents without harsh chlorine bleach or toxic fumes.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#EAF6F2]/40 border border-slate-200">
                <div className="w-10 h-10 rounded-xl bg-[#EAF6F2] text-[#0B5351] flex items-center justify-center mb-3">
                  <ShieldCheck className="w-5 h-5 text-[#0B5351]" />
                </div>
                <h3 className="font-bold text-[#1C2B2A] text-sm mb-1">Police Background-Checked</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Every employee undergoes strict identity and police background vetting before entering client premises.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#EAF6F2]/40 border border-slate-200">
                <div className="w-10 h-10 rounded-xl bg-[#EAF6F2] text-[#0B5351] flex items-center justify-center mb-3">
                  <HeartHandshake className="w-5 h-5 text-[#3E8E5A]" />
                </div>
                <h3 className="font-bold text-[#1C2B2A] text-sm mb-1">24-Hour Guarantee</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  We stand by our work. Free supervisor re-clean within 24 hours if any included area falls short.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#EAF6F2]/40 border border-slate-200">
                <div className="w-10 h-10 rounded-xl bg-[#EAF6F2] text-[#0B5351] flex items-center justify-center mb-3">
                  <Award className="w-5 h-5 text-[#0B5351]" />
                </div>
                <h3 className="font-bold text-[#1C2B2A] text-sm mb-1">Transparent LKR Pricing</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Upfront quotes with no hidden charges, unexpected transport surcharges, or surprise fees.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Client Base & Ongoing Contracts Section */}
      <ClientContracts />

      {/* CTA Section */}
      <CTASection />
    </main>
  );
}
