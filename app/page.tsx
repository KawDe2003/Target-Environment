import React from "react";
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ServicesGrid from "@/components/ServicesGrid";
import WhyChooseUs from "@/components/WhyChooseUs";
import AboutSection from "@/components/AboutSection";
import ProcessSteps from "@/components/ProcessSteps";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import PricingTeaser from "@/components/PricingTeaser";
import ServiceAreaMap from "@/components/ServiceAreaMap";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import FaqAccordion from "@/components/FaqAccordion";
import ContactSection from "@/components/ContactSection";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Commercial, Hospital & Residential Cleaning Services in Colombo | Target Environmental Services",
  description:
    "Target Environmental Services Company (Pvt) Ltd. provides professional commercial, hospital, university, and residential cleaning in Kotahena, Colombo 14, Sri Lanka. 550+ vetted permanent staff. Clients include BIA Airport, Ministry of Public Administration, SJGH Hospital, and Rajarata University.",
  alternates: { canonical: "https://target-env.vercel.app" },
  openGraph: {
    title: "Commercial, Hospital & Residential Cleaning Services in Colombo | Target Environmental Services",
    description:
      "550+ vetted permanent staff. Commercial, hospital, university, and residential cleaning across Greater Colombo. BIA Airport facility partner.",
    url: "https://target-env.vercel.app",
    locale: "en_LK",
    type: "website",
    images: [
      {
        url: "/images/og-preview.svg",
        width: 1200,
        height: 630,
        alt: "Target Environmental Services Company (Pvt) Ltd. — Colombo, Sri Lanka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Commercial, Hospital & Residential Cleaning Services in Colombo | Target Environmental Services",
    description: "Commercial, hospital & residential cleaning in Sri Lanka. 550+ staff. Kotahena, Colombo 14.",
    images: ["/images/og-preview.svg"],
  },
};

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* 1. Hero Section + Verified Client Marquee + Action Hotlines */}
      <Hero />

      {/* 2. All 8 Services Teaser Grid -> links to /services */}
      <ServicesGrid isHomeTeaser={true} />

      {/* 3. Why Choose Us (6 Concrete Value USPs) */}
      <WhyChooseUs />

      {/* 4. Company Leadership Teaser -> links to /about */}
      <AboutSection isHomeTeaser={true} />

      {/* 5. How It Works (Earned 01-04 Steps Sequence) */}
      <ProcessSteps />

      {/* 6. Before & After Visual Restoration Slider */}
      <BeforeAfterSlider />

      {/* 7. Pricing Teaser (Rates from LKR 8,500) -> links to /pricing */}
      <PricingTeaser />

      {/* 8. Service Area Coverage Map (Kotahena HQ & Colombo 01-15 Zones) */}
      <ServiceAreaMap />

      {/* 9. Verified Client Reviews & Feedback */}
      <TestimonialCarousel showTeaserOnly />

      {/* 10. Frequently Asked Questions (Top 5 on Home) */}
      <FaqAccordion limit={5} showCategoryFilter={false} />

      {/* 11. Direct Colombo Contact & Dispatch CTA Band */}
      <ContactSection />

      {/* 12. Final High-Impact CTA Banner */}
      <CTASection />
    </main>
  );
}
