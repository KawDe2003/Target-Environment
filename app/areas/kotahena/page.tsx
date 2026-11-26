import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import CTASection from "@/components/CTASection";
import { SITE_CONFIG } from "@/lib/config";
import { MapPin, Phone, MessageSquare, CheckCircle2 } from "@/components/icons";

export const metadata: Metadata = {
  title: "Cleaning Services in Kotahena, Colombo 13 | Target Environmental Services",
  description:
    "Target Environmental Services Company (Pvt) Ltd., headquartered in adjacent Grandpass (Colombo 14), dispatches fast residential, office, deep cleaning, and disinfection teams to Kotahena and Colombo 13.",
  keywords: [
    "cleaning services Kotahena",
    "house cleaning Colombo 13",
    "office cleaning Kotahena",
    "deep cleaning Kotahena Sri Lanka",
    "cleaning company Colombo 13",
    "Target Environmental Services Kotahena",
  ],
  alternates: { canonical: "https://target-env.vercel.app/areas/kotahena" },
  openGraph: {
    title: "Cleaning Services in Kotahena, Colombo 13 | Target Environmental Services",
    description: "Rapid-dispatch cleaning services for Kotahena, Colombo 13 from our adjacent Grandpass HQ. Residential, commercial, and deep cleaning with vetted staff.",
    url: "https://target-env.vercel.app/areas/kotahena",
  },
};

const cleanWa = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");

export default function KotahenaPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#F8FAFC] to-white py-16 md:py-24 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F2557]/10 text-[#0F2557] text-xs font-bold mb-4 border border-[#0F2557]/15">
            <MapPin className="w-3.5 h-3.5 text-[#DC2626]" />
            <span>Colombo 13 — Kotahena (North Hub)</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B1B3D] tracking-tight mb-4">
            Professional Cleaning Services<br className="hidden sm:block" /> in Kotahena, Colombo 13
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed mb-8">
            Target Environmental Services Company (Pvt) Ltd. deploys directly from our adjacent Central HQ in Grandpass (Colombo 14).
            Our crews reach Kotahena in minutes and serve homes, offices, and businesses across Colombo 13.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
            <a
              href={`https://wa.me/${cleanWa}?text=${encodeURIComponent("Hello! I need cleaning services in Kotahena, Colombo 13.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-[#16A34A] hover:bg-[#15803D] shadow-md transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              WhatsApp for Kotahena Quote
            </a>
            <div className="flex items-center gap-2">
              <a
                href="tel:+94114361614"
                className="min-h-[48px] px-5 py-3.5 rounded-xl font-bold text-sm text-white bg-[#0F2557] hover:bg-[#0B1B3D] shadow-md transition-all flex items-center gap-2"
                title="Call Hotline: 011 436 1614"
              >
                <Phone className="w-4 h-4" />
                <span>011 436 1614</span>
              </a>
              <a
                href="tel:+94114361615"
                className="min-h-[48px] px-5 py-3.5 rounded-xl font-bold text-sm text-white bg-[#0F2557] hover:bg-[#0B1B3D] shadow-md transition-all flex items-center gap-2"
                title="Call Hotline: 011 436 1615"
              >
                <Phone className="w-4 h-4" />
                <span>011 436 1615</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services in Kotahena */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black text-[#0B1B3D] mb-6">Services Available in Kotahena</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "Residential & Apartment Cleaning",
              "Office & Shopfront Cleaning",
              "Deep Cleaning & Annual Contracts",
              "Move-In / Move-Out Cleaning",
              "Post-Construction Cleanup",
              "Disinfection & Sanitization Fogging",
              "Carpet & Upholstery Cleaning",
              "Window & Glass Cleaning",
            ].map((svc) => (
              <div key={svc} className="flex items-center gap-2.5 p-3.5 rounded-xl bg-[#F8FAFC] border border-[#0F2557]/10">
                <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
                <span className="text-sm font-semibold text-[#0B1B3D]">{svc}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/services" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm text-white bg-[#0F2557] hover:bg-[#0B1B3D] shadow-xs">
              View All Services &rarr;
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
