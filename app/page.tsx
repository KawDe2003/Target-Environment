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
  title: "Commercial, Hospital & Residential Cleaning Services in Colombo | Target Environmental Services",
  description:
    "Established in 1999. Target Environmental Services Company (Pvt) Ltd. provides professional commercial, hospital, university, and residential cleaning in Colombo 14, Sri Lanka. 550+ permanent staff.",
  alternates: { canonical: "https://target-env.vercel.app" },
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
