import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import ServicesGrid from "@/components/ServicesGrid";
import ClientContracts from "@/components/ClientContracts";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import BlogSection from "@/components/BlogSection";
import CTASection from "@/components/CTASection";
import { SITE_INFO, SHOW_BLOG, SHOW_TESTIMONIALS } from "@/lib/config";

export const metadata: Metadata = {
  title: "Cleaning Services in Colombo & Greater Colombo | Target Environmental Services",
  description: `Established in 1999. ${SITE_INFO.name} provides home, office, hospital, and commercial cleaning. ${SITE_INFO.coverage} 550+ permanent staff.`,
  keywords: [
    "cleaning services Colombo",
    "house cleaning Colombo",
    "office cleaning Sri Lanka",
    "commercial cleaning Colombo",
    "deep cleaning Colombo",
    "carpet cleaning Colombo",
    "hospital cleaning Sri Lanka",
    "Target Environmental Services",
  ],
  alternates: { canonical: "https://target-env.vercel.app" },
  openGraph: {
    title: "Cleaning Services in Colombo & Greater Colombo | Target Environmental Services",
    description: `550+ permanent staff providing home, office, hospital, and commercial cleaning. ${SITE_INFO.coverage}`,
    url: "https://target-env.vercel.app",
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

      {/* 3. Short Clients Strip */}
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
