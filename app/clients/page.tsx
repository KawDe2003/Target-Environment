import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import ClientContracts from "@/components/ClientContracts";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import CTASection from "@/components/CTASection";
import { ArrowLeft } from "@/components/icons";

export const metadata: Metadata = {
  title: "Institutional, Hospital & Corporate Cleaning Contracts in Sri Lanka | Target Environmental Services",
  description:
    "Verified cleaning contracts across Sri Lanka: Bandaranaike International Airport (BIA), Ministry of Public Administration, state hospitals, and national universities. 550+ deployed permanent personnel.",
  keywords: [
    "Target Environmental Services clients",
    "cleaning contracts Sri Lanka",
    "BIA airport cleaning service",
    "government ministry cleaning Colombo",
    "hospital environmental services Sri Lanka",
    "university cleaning contractor Sri Lanka",
    "institutional cleaning Colombo",
    "facility management Sri Lanka",
  ],
  alternates: { canonical: "https://target-env.vercel.app/clients" },
  openGraph: {
    title: "Institutional, Hospital & Corporate Cleaning Contracts in Sri Lanka | Target Environmental Services",
    description: "550+ permanent staff deployed across BIA Airport, government ministries, state hospitals, and national universities. Verified ongoing contracts.",
    url: "https://target-env.vercel.app/clients",
    locale: "en_LK",
    type: "website",
    images: [
      {
        url: "/images/og-preview.png",
        width: 1200,
        height: 630,
        alt: "Institutional, Hospital & Corporate Cleaning Contracts in Sri Lanka — Target Environmental Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Institutional, Hospital & Corporate Cleaning Contracts in Sri Lanka | Target Environmental Services",
    description: "550+ permanent personnel servicing state ministries, airports, and hospitals nationwide.",
    images: ["/images/og-preview.png"],
  },
};

export default function ClientsPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-[#F8FAFC] to-white py-8 sm:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Breadcrumb / Back Navigation */}
          <div className="mb-6 flex items-center justify-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2557] bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-2xs hover:bg-[#F8FAFC] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#0F2557] text-xs font-bold mb-4 border border-[#0F2557]/15 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
            <span>National Enterprise &amp; Institutional Clients</span>
          </div>

          <h1 className="fluid-h1 font-black text-[#0B1B3D] tracking-tight max-w-4xl mx-auto">
            Verified Institutional Portfolio &amp; Major National Contracts
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Target Environmental Services Company (Pvt) Ltd. manages ongoing environmental, hospital, airport, and academic facility operations. Browse our official verified contracts below.
          </p>
        </div>
      </section>

      {/* Full Client Contracts Portfolio with Category Filters and All 12 Verified Clients */}
      <ClientContracts
        isHomeView={false}
        title="Permanent Crew Deployed Facilities Across Sri Lanka"
        subtitle="Filter by sector to inspect deployed permanent cleaning personnel across state ministries, airports, hospitals, and universities."
      />

      {/* Sector Case Study Spotlights & Institutional Compliance Standards */}
      <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-black uppercase tracking-wider text-[#DC2626] block mb-2">
              Proven Track Record
            </span>
            <h2 className="fluid-h2 font-black text-[#0B1B3D] tracking-tight">
              Sector Case Studies &amp; High-Security Facility Deployments
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Examining our operational methodology across aviation hubs, healthcare complexes, and state ministries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Case Study 1: Aviation */}
            <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-[#DC2626] bg-red-50 px-2.5 py-1 rounded-full border border-red-100 inline-block mb-3">
                  Aviation &amp; Transit
                </span>
                <h3 className="text-lg font-bold text-[#0B1B3D] font-heading mb-2">
                  Bandaranaike International Airport (BIA)
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  190 permanent, vetted sanitation crew members deployed around the clock across 3 continuous daily shifts. Maintaining high-traffic arrival terminals with automated ride-on scrubbers and non-slip eco formulations.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-200 text-xs font-bold text-[#0F2557] flex items-center justify-between">
                <span>190 Crew Members</span>
                <span className="text-[#16A34A]">24/7 Operations</span>
              </div>
            </div>

            {/* Case Study 2: Healthcare */}
            <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-[#0F2557] bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100 inline-block mb-3">
                  Healthcare &amp; Bio-Care
                </span>
                <h3 className="text-lg font-bold text-[#0B1B3D] font-heading mb-2">
                  Sri Jayewardenepura General Hospital
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  Specialized hospital-grade hygiene management, infection control surface wipe-downs, and clinical grounds sanitation using hospital-certified antimicrobial solutions that eliminate pathogens without aerosol toxicity.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-200 text-xs font-bold text-[#0F2557] flex items-center justify-between">
                <span>Infection Control</span>
                <span className="text-[#16A34A]">Bio-Certified</span>
              </div>
            </div>

            {/* Case Study 3: Government */}
            <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-[#16A34A] bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100 inline-block mb-3">
                  Government &amp; Security
                </span>
                <h3 className="text-lg font-bold text-[#0B1B3D] font-heading mb-2">
                  Ministry of Public Administration
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  Maintaining executive ministerial complexes at Independence Square. 100% of staff carry verified clean police clearances and official company photo ID badges to operate within restricted government perimeters.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-200 text-xs font-bold text-[#0F2557] flex items-center justify-between">
                <span>40 Staff Deployed</span>
                <span className="text-[#16A34A]">Police Vetted</span>
              </div>
            </div>
          </div>

          {/* Institutional Compliance & Insurance Trust Badges */}
          <div className="bg-[#0B1B3D] rounded-2xl p-6 sm:p-8 text-white grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <span className="text-2xl font-black text-white block mb-1">100%</span>
              <span className="text-xs font-bold text-slate-200 block">EPF / ETF Compliant</span>
              <span className="text-[10px] text-slate-400">All personnel permanent</span>
            </div>
            <div>
              <span className="text-2xl font-black text-[#16A34A] block mb-1">Police Cleared</span>
              <span className="text-xs font-bold text-slate-200 block">Criminal Background Vetted</span>
              <span className="text-[10px] text-slate-400">Zero casual street hires</span>
            </div>
            <div>
              <span className="text-2xl font-black text-[#60A5FA] block mb-1">Fully Insured</span>
              <span className="text-xs font-bold text-slate-200 block">Public Liability Coverage</span>
              <span className="text-[10px] text-slate-400">Insured property protection</span>
            </div>
            <div>
              <span className="text-2xl font-black text-[#FCA5A5] block mb-1">Eco-Safe</span>
              <span className="text-xs font-bold text-slate-200 block">Botanical Formulations</span>
              <span className="text-[10px] text-slate-400">Non-caustic &amp; baby safe</span>
            </div>
          </div>
        </div>
      </section>

      {/* Before & After Restoration Gallery */}
      <BeforeAfterSlider />

      {/* Verified Client Testimonials & Feedback */}
      <TestimonialCarousel />

      {/* Final Action CTA */}
      <CTASection />
    </main>
  );
}
