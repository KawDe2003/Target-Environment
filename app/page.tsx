import React from "react";
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ClientLogoMarquee from "@/components/ClientLogoMarquee";
import ServicesGrid from "@/components/ServicesGrid";
import ProcessSteps from "@/components/ProcessSteps";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import WhyChooseUs from "@/components/WhyChooseUs";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import BlogSection from "@/components/BlogSection";
import FaqAccordion from "@/components/FaqAccordion";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Cleaning Services in Colombo & Greater Colombo | Target Environmental Services",
  description:
    "Established in 1999. Target Environmental Services Company (Pvt) Ltd. provides trusted home, office, hospital, and commercial cleaning across Colombo and Greater Colombo within a 30 km radius. 550+ permanent staff.",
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
    description:
      "550+ permanent staff providing home, office, hospital, and commercial cleaning across Colombo and Greater Colombo.",
    url: "https://target-env.vercel.app",
    locale: "en_LK",
    type: "website",
    images: [{ url: "/images/og-preview.png", width: 1200, height: 630, alt: "Target Environmental Services Colombo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cleaning Services in Colombo | Target Environmental Services",
    description: "Trusted home, office, and commercial cleaning in Colombo since 1999.",
    images: ["/images/og-preview.png"],
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Animated Trusted Client Logos */}
      <Reveal>
        <ClientLogoMarquee />
      </Reveal>

      {/* 3. Services Overview */}
      <Reveal>
        <ServicesGrid isHomeTeaser={true} />
      </Reveal>

      {/* 4. Simple 3-Step Booking & Cleaning Process */}
      <Reveal>
        <ProcessSteps />
      </Reveal>

      {/* 5. Interactive Before & After Results */}
      <Reveal>
        <BeforeAfterSlider />
      </Reveal>

      {/* 6. Why Choose Target */}
      <Reveal>
        <WhyChooseUs />
      </Reveal>

      {/* 7. Client Testimonials */}
      <Reveal>
        <TestimonialCarousel />
      </Reveal>

      {/* 8. Blog & Cleaning Guides */}
      <Reveal>
        <BlogSection />
      </Reveal>

      {/* 9. Frequently Asked Questions */}
      <Reveal>
        <FaqAccordion />
      </Reveal>

      {/* 10. Final Conversion CTA */}
      <Reveal>
        <CTASection />
      </Reveal>
    </main>
  );
}
