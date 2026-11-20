import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Award,
  Leaf,
  MapPin,
  Clock,
  HeartHandshake,
  CheckCircle2,
  CheckCircle,
  Phone,
  MessageSquare,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import CTASection from "@/components/CTASection";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "About Us | Target Environmental Services Company (Pvt) Ltd. Colombo",
  description:
    "Established in 1999. Target Environmental Services Company (Pvt) Ltd., founded by Mr. Sidath Rathnayake. Over 550+ police-vetted staff delivering eco-friendly commercial, hospital, and residential cleaning across Colombo 14 and Sri Lanka.",
  keywords: [
    "Target Environmental Services",
    "Target Environmental Services Company Pvt Ltd",
    "Sidath Rathnayake",
    "cleaning company Colombo 14",
    "Grandpass cleaning company",
    "cleaning services Sri Lanka",
    "commercial cleaning Colombo",
    "eco-friendly cleaning Sri Lanka",
    "police-cleared cleaners Colombo",
  ],
  alternates: { canonical: "https://target-env.vercel.app/about" },
  openGraph: {
    title: "About Us | Target Environmental Services Company (Pvt) Ltd.",
    description:
      "Established in 1999. Founded by Mr. Sidath Rathnayake. 550+ vetted staff, 27+ years of trusted cleaning for BIA Airport, state ministries, and Colombo residences.",
    url: "https://target-env.vercel.app/about",
    locale: "en_LK",
    type: "website",
    images: [
      {
        url: "/images/og-preview.svg",
        width: 1200,
        height: 630,
        alt: "About Target Environmental Services Company (Pvt) Ltd.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Target Environmental Services Company (Pvt) Ltd.",
    description: "Established in 1999. Founder: Sidath Rathnayake. 550+ vetted staff in Colombo 14.",
    images: ["/images/og-preview.svg"],
  },
};

export default function AboutPage() {
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Header with Back to Home Link */}
      <section className="bg-gradient-to-b from-[#F8FAFC] to-white py-8 sm:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2557] bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-2xs hover:bg-[#F8FAFC] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>

          <h1 className="fluid-h1 font-black text-[#0B1B3D] tracking-tight max-w-4xl mx-auto">
            About Target Environmental Services
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Established in 1999. Headquartered at No. 38, Jethawana Road, Grandpass, Colombo 14, delivering hospital-grade, eco-conscious cleaning standards across Colombo residencies and nationwide facilities.
          </p>
        </div>
      </section>

      {/* Leadership Section: Verified Founder & Managing Director */}
      <section className="py-10 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F8FAFC]/60 rounded-2xl sm:rounded-3xl p-4 sm:p-10 border border-[#0F2557]/15 shadow-sm card-hover-lift">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              {/* Founder Portrait */}
              <div className="shrink-0 w-full sm:w-72 md:w-80 group">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-md border-2 border-white transition-transform duration-300 group-hover:scale-101">
                  <Image
                    src={SITE_CONFIG.founder.image}
                    alt="Mr. Sidath Rathnayake, Founder & Managing Director of Target Environmental Services Colombo"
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
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0F2557]/10 text-[#0F2557] text-xs font-bold">
                  <Award className="w-3.5 h-3.5 text-[#DC2626]" />
                  <span>Leadership &amp; Founder</span>
                </div>

                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#0B1B3D] font-heading">
                    {SITE_CONFIG.founder.name}
                  </h2>
                  <p className="text-sm font-bold text-[#0F2557] mt-1">
                    {SITE_CONFIG.founder.role} — {SITE_CONFIG.legalName}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {SITE_CONFIG.founder.bio}
                </p>

                <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-3 text-xs text-slate-700 font-semibold">
                  <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
                    <span>Est. 1999 (27+ Years of Trust)</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
                    <span>550+ Permanent Staff</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
                    <span>Colombo 14 Operations HQ</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
                    <span>BIA Airport Terminal Partner</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Vision & Mission */}
      <section className="py-14 bg-gradient-to-b from-[#F8FAFC] to-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Vision */}
            <div className="rounded-3xl p-7 sm:p-8 bg-[#0B1B3D] text-white shadow-md border border-slate-700/70 relative overflow-hidden flex flex-col justify-between">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#FCA5A5] border border-white/15 text-xs font-bold uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5 text-[#FCA5A5]" />
                  <span>Our Strategic Direction</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white font-heading">
                  Corporate Vision
                </h3>
                <p className="text-lg sm:text-xl font-bold text-white/95 leading-snug font-heading italic">
                  &ldquo;A cleaner, healthier Sri Lanka, built on trust.&rdquo;
                </p>
              </div>
              <p className="text-xs text-slate-300 mt-5 pt-4 border-t border-slate-800 leading-relaxed">
                Founded in 1999, our vision inspires every commercial contract, state airport maintenance protocol, and residential clean we undertake across the island.
              </p>
            </div>

            {/* Mission */}
            <div className="rounded-3xl p-7 sm:p-8 bg-white text-[#0B1B3D] shadow-sm border border-slate-200 relative overflow-hidden flex flex-col justify-between">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8FAFC] text-[#16A34A] border border-slate-200 text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
                  <span>Our Daily Purpose</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-[#0B1B3D] font-heading">
                  Operational Mission
                </h3>
                <p className="text-lg sm:text-xl font-bold text-[#0B1B3D] leading-snug font-heading italic">
                  &ldquo;Reliable, eco-safe cleaning delivered by vetted professionals and guaranteed every time.&rdquo;
                </p>
              </div>
              <p className="text-xs text-slate-600 mt-5 pt-4 border-t border-slate-100 leading-relaxed">
                Backed by 550+ police-cleared personnel, biodegradable plant formulations, commercial HEPA extractors, and our free 24-hour supervisor re-clean guarantee.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story & Philosophy Section */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-black text-[#0B1B3D] font-heading">
                A Reliable Cleaning Service Born in Grandpass &amp; Kotahena
              </h2>
              <div className="text-sm sm:text-base text-slate-600 space-y-4 leading-relaxed">
                <p>
                  Target Environmental Services Company (Pvt) Ltd. was established in 1999 to provide Colombo residences, commercial workspaces, and national facilities with dependable, eco-conscious environmental cleaning solutions. For over 27 years, our operations have upheld an unwavering commitment to health, human safety, and environmental stewardship.
                </p>
                <p>
                  We prioritize health, human safety, and environmental care by selecting biodegradable botanical detergents and non-toxic sanitizing solutions that protect families, employees, and patients.
                </p>
                <p>
                  Today, from our central dispatch base at No. 38, Jethawana Road, Grandpass, Colombo 14 (Postal Code 01400), our teams service residences, corporate offices, and national institutions across all 15 postal districts of Colombo and nationwide.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#0F2557]/20 text-xs text-[#0F2557] flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5" />
                <p>
                  Central Operations &amp; Depot at No. 38, Jethawana Road, Grandpass, Colombo 14 (Postal Code 01400), with mobile dispatch units active throughout Kotahena (Colombo 13), Colombo 1–15, and adjoining suburban zones.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/clients"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#0F2557] hover:bg-[#0B1B3D] shadow-sm transition-all"
                >
                  <span>View Our Verified Client Portfolio (All 12)</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Core Values 4-Grid */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200 shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] text-[#22C55E] flex items-center justify-center mb-3">
                  <Leaf className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-[#0B1B3D] text-sm mb-1">Eco-Conscious Formulations</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Certified biodegradable botanical detergents without harsh chlorine bleach or toxic fumes.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200 shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] text-[#0F2557] flex items-center justify-center mb-3">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-[#0B1B3D] text-sm mb-1">Police Background-Checked</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Every employee undergoes strict identity and police background vetting before entering client premises.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200 shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] text-[#DC2626] flex items-center justify-center mb-3">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-[#0B1B3D] text-sm mb-1">24-Hour Guarantee</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  We stand by our work. Free supervisor re-clean within 24 hours if any included area falls short.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200 shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] text-[#0F2557] flex items-center justify-center mb-3">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-[#0B1B3D] text-sm mb-1">Transparent Quotations</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Upfront, tailored quotations with no hidden charges, unexpected transport surcharges, or surprise fees.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Staff Vetting Protocol & Eco-Safe Chemical Standards */}
      <section className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-black uppercase tracking-wider text-[#DC2626] block mb-2">
              Enterprise Quality Assurance
            </span>
            <h2 className="fluid-h2 font-black text-[#0B1B3D] tracking-tight">
              Rigorous Staff Vetting &amp; Eco-Safe Chemical Standards
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              How we ensure the highest degree of security, trust, and surface safety across Sri Lankan homes and national facilities.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* 1. Four-Stage Staff Vetting Protocol */}
            <div className="bg-white p-7 sm:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-red-50 text-[#DC2626] flex items-center justify-center font-bold">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#0B1B3D] font-heading">
                    4-Stage Staff Vetting Protocol
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mb-6">
                  Unlike platforms using unverified casual labor, all 550+ personnel are permanent employees selected through strict procedural screening:
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#0F2557] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      1
                    </span>
                    <div>
                      <h4 className="text-xs font-bold text-[#0B1B3D]">Grama Niladhari &amp; NIC Verification</h4>
                      <p className="text-[11px] text-slate-500">Physical address verification and national identity validation before application acceptance.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#0F2557] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      2
                    </span>
                    <div>
                      <h4 className="text-xs font-bold text-[#0B1B3D]">Sri Lanka Police Criminal Clearance</h4>
                      <p className="text-[11px] text-slate-500">Official police background record check to guarantee zero criminal record history.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#0F2557] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      3
                    </span>
                    <div>
                      <h4 className="text-xs font-bold text-[#0B1B3D]">40-Hour Technical Training Academy</h4>
                      <p className="text-[11px] text-slate-500">Comprehensive training on HEPA extractors, chemical dilution, surface safety, and client etiquette.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#0F2557] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      4
                    </span>
                    <div>
                      <h4 className="text-xs font-bold text-[#0B1B3D]">Permanent EPF/ETF &amp; Photo ID Issuance</h4>
                      <p className="text-[11px] text-slate-500">Full statutory benefits, permanent employment contract, official company uniform, and biometric security ID.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-[#16A34A]">
                <CheckCircle className="w-4 h-4 text-[#16A34A]" />
                <span>Zero casual daily hires • 100% full-time accountability</span>
              </div>
            </div>

            {/* 2. Eco-Safe Chemical Standards */}
            <div className="bg-white p-7 sm:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-[#16A34A] flex items-center justify-center font-bold">
                    <Leaf className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#0B1B3D] font-heading">
                    Eco-Safe Botanical Cleaning Formulations
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mb-6">
                  We formulate our cleaning chemistry around plant-derived surfactants that safely protect vulnerable occupants and expensive architectural finishes:
                </p>

                <div className="space-y-4">
                  <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-100">
                    <h4 className="text-xs font-bold text-[#0B1B3D] mb-1">Non-Toxic &amp; Chlorine-Free</h4>
                    <p className="text-[11px] text-slate-600">Free from hazardous VOC aerosols, harsh caustic acids, and synthetic chlorine bleach. Safe for asthma sufferers, toddlers, and family pets.</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-100">
                    <h4 className="text-xs font-bold text-[#0B1B3D] mb-1">Neutral pH Architectural Care</h4>
                    <p className="text-[11px] text-slate-600">Specifically engineered for natural Italian marble, granite counters, imported ceramic tiles, and hardwood parquet without etching or dulling.</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <h4 className="text-xs font-bold text-[#0B1B3D] mb-1">Biodegradable Environmental Stewardship</h4>
                    <p className="text-[11px] text-slate-600">Rapidly breaks down into harmless natural components upon entering greywater drainage, protecting Colombo&apos;s canal waterways and coastal ecology.</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-[#0F2557]">
                <ShieldCheck className="w-4 h-4 text-[#0F2557]" />
                <span>Certified safe for residential homes, hospitals, and daycares</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <FaqAccordion showCategoryFilter />

      {/* CTA Section */}
      <CTASection />
    </main>
  );
}
