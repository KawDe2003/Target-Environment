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
        url: "/images/og-preview.svg",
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
    images: ["/images/og-preview.svg"],
  },
};

export default function ClientsPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-[#F8FAFC] to-white py-14 sm:py-20 border-b border-slate-200">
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

      {/* Before & After Restoration Gallery */}
      <BeforeAfterSlider />

      {/* Verified Client Testimonials & Feedback */}
      <TestimonialCarousel />

      {/* Final Action CTA */}
      <CTASection />
    </main>
  );
}
