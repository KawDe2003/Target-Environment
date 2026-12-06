import React from "react";
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ServicesGrid from "@/components/ServicesGrid";
import WhyChooseUs from "@/components/WhyChooseUs";
import ServiceAreaMap from "@/components/ServiceAreaMap";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Commercial, Hospital & Residential Cleaning Services in Colombo | Target Environmental Services",
  description:
    "Established in 1999. Target Environmental Services Company (Pvt) Ltd. provides professional commercial, hospital, university, and residential cleaning in Colombo 14, Sri Lanka. Vision: A cleaner, healthier Sri Lanka, built on trust. 550+ vetted permanent staff.",
  alternates: { canonical: "https://target-env.vercel.app" },
  openGraph: {
    title: "Commercial, Hospital & Residential Cleaning Services in Colombo | Target Environmental Services",
    description:
      "Established in 1999. 550+ vetted permanent staff. Commercial, hospital, university, and residential cleaning across Greater Colombo. BIA Airport facility partner.",
    url: "https://target-env.vercel.app",
    locale: "en_LK",
    type: "website",
    images: [
      {
        url: "/images/og-preview.png",
        width: 1200,
        height: 630,
        alt: "Target Environmental Services Company (Pvt) Ltd. — Colombo, Sri Lanka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Commercial, Hospital & Residential Cleaning Services in Colombo | Target Environmental Services",
    description: "Established in 1999. Commercial, hospital & residential cleaning in Sri Lanka. 550+ staff. Colombo 14.",
    images: ["/images/og-preview.png"],
  },
};

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* 1. Hero Section & Trusted Client Strip */}
      <Hero />

      {/* 2. Core Services Overview -> links to /services */}
      <ServicesGrid isHomeTeaser={true} />

      {/* 3. Why Choose Us */}
      <WhyChooseUs />

      {/* 4. Colombo 1–15 Service Areas */}
      <ServiceAreaMap />

      {/* 5. Direct Contact & Quick Inquiry */}
      <ContactSection />
    </main>
  );
}
