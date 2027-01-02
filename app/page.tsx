import React from "react";
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ServicesGrid from "@/components/ServicesGrid";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import ClientContracts from "@/components/ClientContracts";
import MiniFaq from "@/components/MiniFaq";
import CTASection from "@/components/CTASection";
import { SITE_INFO } from "@/lib/config";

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
    <main className="bg-white">
      {/* Page 1: Hero */}
      <div className="snap-start min-h-[calc(100dvh-64px)] flex flex-col justify-center">
        <Hero />
      </div>

      {/* Page 2: Services Overview */}
      <div className="snap-start min-h-[calc(100dvh-64px)] flex flex-col justify-center">
        <ServicesGrid isHomeTeaser={true} />
      </div>

      {/* Page 3: Before & After Results */}
      <div className="snap-start min-h-[calc(100dvh-64px)] flex flex-col justify-center">
        <BeforeAfterSlider />
      </div>

      {/* Page 4: Trusted Clients */}
      <div className="snap-start min-h-[calc(100dvh-64px)] flex flex-col justify-center">
        <ClientContracts
          isHomeView={true}
          title="Our Institutional & Corporate Clients"
          subtitle="We support airports, state hospitals, ministries, universities, and private properties across Sri Lanka."
        />
      </div>

      {/* Page 5: Quick FAQ */}
      <div className="snap-start min-h-[calc(100dvh-64px)] flex flex-col justify-center bg-slate-50">
        <MiniFaq />
      </div>

      {/* Page 6: Final CTA */}
      <div className="snap-start">
        <CTASection />
      </div>
    </main>
  );
}
