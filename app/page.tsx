import React from "react";
import Hero from "@/components/Hero";
import ServicesGrid from "@/components/ServicesGrid";
import WhyChooseUs from "@/components/WhyChooseUs";
import ClientContracts from "@/components/ClientContracts";
import AboutSection from "@/components/AboutSection";
import ProcessSteps from "@/components/ProcessSteps";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import PricingTable from "@/components/PricingTable";
import PricingCalculator from "@/components/PricingCalculator";
import ServiceAreaMap from "@/components/ServiceAreaMap";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import FaqAccordion from "@/components/FaqAccordion";
import ContactSection from "@/components/ContactSection";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* 1. Hero Section + Trust Matrix + Quick CTAs */}
      <Hero />

      {/* 2. All 8 Services Grid (Interactive Filter + Inline Checklist + Direct Booking) */}
      <ServicesGrid />

      {/* 3. Why Choose Us (6 Concrete USPs) */}
      <WhyChooseUs />

      {/* 4. Verified Institutional Client Base & Major Contracts (BIA Airport, Universities, Ministries) */}
      <ClientContracts isHomeView={true} />

      {/* 5. Company Background & Executive Leadership (Mr. Sidath Rathnayake, Colombo 14 HQ) */}
      <AboutSection />

      {/* 6. How It Works (Earned 01-04 Sequence) */}
      <ProcessSteps />

      {/* 7. Before & After Visual Restoration Slider */}
      <BeforeAfterSlider showTeaserOnly={false} />

      {/* 8. Pricing Packages (3 Distinct Tiers in LKR) */}
      <PricingTable />

      {/* 9. Interactive Colombo Cleaning Cost Calculator */}
      <PricingCalculator />

      {/* 10. Service Area Coverage Map (Kotahena HQ & Colombo 01-15 Zones) */}
      <ServiceAreaMap />

      {/* 11. Client Reviews & Feedback */}
      <TestimonialCarousel showTeaserOnly />

      {/* 12. Frequently Asked Questions (Categorized Accordion) */}
      <FaqAccordion limit={8} showCategoryFilter />

      {/* 13. Direct Colombo Contact, Hotlines & Interactive Booking Form */}
      <ContactSection />

      {/* 14. Final High-Impact CTA Banner */}
      <CTASection />
    </main>
  );
}
