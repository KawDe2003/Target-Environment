import React from "react";
import Hero from "@/components/Hero";
import ServicesGrid from "@/components/ServicesGrid";
import WhyChooseUs from "@/components/WhyChooseUs";
import ClientContracts from "@/components/ClientContracts";
import ProcessSteps from "@/components/ProcessSteps";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import ServiceAreaMap from "@/components/ServiceAreaMap";
import PricingTable from "@/components/PricingTable";
import FaqAccordion from "@/components/FaqAccordion";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* 1. Hero Section + Trust Badges */}
      <Hero />

      {/* 2. Services Overview (All 8 services) */}
      <ServicesGrid />

      {/* 3. Why Choose Us (6 USPs) */}
      <WhyChooseUs />

      {/* 4. Verified Client Base & Major Contracts */}
      <ClientContracts />

      {/* 5. How It Works (4 Steps) */}
      <ProcessSteps />

      {/* 5. Before & After Gallery Teaser */}
      <BeforeAfterSlider showTeaserOnly />

      {/* 6. Testimonials Carousel */}
      <TestimonialCarousel showTeaserOnly />

      {/* 7. Service Area Map (Kotahena + Colombo 1-15) */}
      <ServiceAreaMap />

      {/* 8. Pricing Teaser (3 Tiers in LKR) */}
      <PricingTable />

      {/* 9. FAQ Accordion (Common Colombo inquiries) */}
      <FaqAccordion limit={6} />

      {/* 10. Final CTA Banner */}
      <CTASection />
    </main>
  );
}
