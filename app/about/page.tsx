import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Leaf, HeartHandshake, CheckCircle2, MapPin, Award, Users, ArrowRight, ArrowLeft } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";
import FaqAccordion from "@/components/FaqAccordion";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About Target Environmental Services | 550+ Police-Vetted Staff in Colombo 14",
  description:
    "Founded by Mr. Sidath Rathnayake with central dispatch at No. 38, Jethawana Road, Grandpass, Colombo 14. 550+ permanent, police-vetted staff delivering hospital-grade, eco-conscious cleaning across Greater Colombo.",
  alternates: { canonical: "https://target-env.vercel.app/about" },
  openGraph: {
    title: "About Target Environmental Services | 550+ Police-Vetted Staff in Colombo 14",
    description: "550+ permanent personnel managing national aviation hubs, state ministries, hospitals, and residencies across Greater Colombo.",
    url: "https://target-env.vercel.app/about",
    locale: "en_LK",
    type: "website",
    images: [
      {
        url: "/images/og-preview.svg",
        width: 1200,
        height: 630,
        alt: "About Target Environmental Services Company (Pvt) Ltd. — Colombo, Sri Lanka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Target Environmental Services | 550+ Police-Vetted Staff in Colombo 14",
    description: "550+ permanent staff, 20+ years of institutional and commercial facility management in Sri Lanka.",
    images: ["/images/og-preview.svg"],
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Header with Back to Home Link */}
      <section className="bg-gradient-to-b from-[#F8FAFC] to-white py-14 sm:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#0F2557] hover:text-[#0B1B3D] transition-colors bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-2xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>

          <h1 className="fluid-h1 font-black text-[#0B1B3D] tracking-tight max-w-4xl mx-auto">
            About Target Environmental Services
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Headquartered at No. 38, Jethawana Road, Grandpass, Colombo 14, delivering hospital-grade, eco-conscious cleaning standards across Colombo residencies and nationwide facilities.
          </p>
        </div>
      </section>

      {/* Leadership Section: Verified Founder & Managing Director */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F8FAFC]/60 rounded-3xl p-6 sm:p-10 border border-[#0F2557]/15 shadow-sm card-hover-lift">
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

      {/* Story & Philosophy Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-black text-[#0B1B3D] font-heading">
                A Reliable Cleaning Service Born in Grandpass &amp; Kotahena
              </h2>
              <div className="text-sm sm:text-base text-slate-600 space-y-4 leading-relaxed">
                <p>
                  Target Environmental Services Company (Pvt) Ltd. was established to provide Colombo residences, commercial workspaces, and national facilities with dependable, eco-conscious environmental cleaning solutions.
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

      {/* Frequently Asked Questions */}
      <FaqAccordion showCategoryFilter />

      {/* CTA Section */}
      <CTASection />
    </main>
  );
}
