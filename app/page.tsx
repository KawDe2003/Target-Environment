import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import ServicesGrid from "@/components/ServicesGrid";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import ClientContracts from "@/components/ClientContracts";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import BlogSection from "@/components/BlogSection";
import CTASection from "@/components/CTASection";
import { SITE_INFO, SHOW_BLOG, SHOW_TESTIMONIALS } from "@/lib/config";

export const metadata: Metadata = {
  title: "Sri Lanka's No. 01 Cleaning Service | Target Environmental Services",
  description: `Sri Lanka's No. 01 cleaning service since 1999. ${SITE_INFO.name} provides home, office, hospital, and commercial cleaning. ${SITE_INFO.coverage} 550+ permanent staff.`,
  keywords: [
    "Sri Lanka No 01 cleaning service",
    "cleaning services Colombo",
    "house cleaning Colombo",
    "office cleaning Sri Lanka",
    "commercial cleaning Colombo",
    "deep cleaning Colombo",
    "carpet cleaning Colombo",
    "hospital cleaning Sri Lanka",
    "Target Environmental Services",
  ],
  alternates: { canonical: "https://targetenviro.com" },
  openGraph: {
    title: "Sri Lanka's No. 01 Cleaning Service | Target Environmental Services",
    description: `Sri Lanka's No. 01 cleaning service. 550+ permanent staff providing home, office, hospital, and commercial cleaning. ${SITE_INFO.coverage}`,
    url: "https://targetenviro.com",
    locale: "en_LK",
    type: "website",
    images: [{ url: "/images/og-preview.png", width: 1200, height: 630, alt: "Target Environmental Services Colombo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cleaning Services in Colombo | Target Environmental Services",
    description: `Trusted home, office, and commercial cleaning in Colombo since 1999. ${SITE_INFO.coverage}`,
    images: ["/images/og-preview.png"],
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* 1. Hero */}
      <Hero />

      {/* 2. Services Overview */}
      <ServicesGrid isHomeTeaser={true} />

      {/* 3. Simple 3-Step Process Strip */}
      <section className="py-10 sm:py-12 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <div className="rounded-2xl bg-white p-5 border border-slate-200 shadow-2xs hover:shadow-md hover:-translate-y-0.5 hover:border-[#0F2557]/30 transition-all duration-200 flex items-start gap-3.5">
              <span className="w-8 h-8 rounded-lg bg-[#0F2557] text-white text-xs font-bold flex items-center justify-center shrink-0">01</span>
              <div>
                <h3 className="text-sm font-bold text-[#0B1B3D]">Message or Call Us</h3>
                <p className="text-xs text-slate-600 mt-1">Share your property type and location in one click.</p>
              </div>
            </div>
            <div className="rounded-2xl bg-white p-5 border border-slate-200 shadow-2xs hover:shadow-md hover:-translate-y-0.5 hover:border-[#0F2557]/30 transition-all duration-200 flex items-start gap-3.5">
              <span className="w-8 h-8 rounded-lg bg-[#DC2626] text-white text-xs font-bold flex items-center justify-center shrink-0">02</span>
              <div>
                <h3 className="text-sm font-bold text-[#0B1B3D]">Free Site Inspection</h3>
                <p className="text-xs text-slate-600 mt-1">We confirm a clear, itemised quote with no advance fees.</p>
              </div>
            </div>
            <div className="rounded-2xl bg-white p-5 border border-slate-200 shadow-2xs hover:shadow-md hover:-translate-y-0.5 hover:border-[#0F2557]/30 transition-all duration-200 flex items-start gap-3.5">
              <span className="w-8 h-8 rounded-lg bg-[#16A34A] text-white text-xs font-bold flex items-center justify-center shrink-0">03</span>
              <div>
                <h3 className="text-sm font-bold text-[#0B1B3D]">Spotless Handover</h3>
                <p className="text-xs text-slate-600 mt-1">Delivered by our trained team with a 24-hour guarantee.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Before & After Results */}
      <BeforeAfterSlider />

      {/* 5. Short Clients Strip */}
      <ClientContracts
        isHomeView={true}
        title="Our Institutional & Corporate Clients"
        subtitle="We support airports, state hospitals, ministries, universities, and private properties across Sri Lanka."
      />

      {/* Optional Phase 2 sections gated behind config flags */}
      {SHOW_TESTIMONIALS && <TestimonialCarousel />}
      {SHOW_BLOG && <BlogSection />}

      {/* Compact FAQ link */}
      <div className="py-5 bg-slate-50 border-t border-slate-200 text-center px-4">
        <p className="text-xs sm:text-sm text-slate-600">
          Have a question?{" "}
          <Link href="/faq" className="font-semibold text-[#0F2557] hover:text-[#DC2626] underline underline-offset-4">
            See our FAQ
          </Link>
        </p>
      </div>

      {/* 4. Clear Quote / WhatsApp / Email CTA */}
      <CTASection />
    </main>
  );
}
