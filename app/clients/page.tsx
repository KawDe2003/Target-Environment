import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import ClientContracts from "@/components/ClientContracts";
import CTASection from "@/components/CTASection";
import { ArrowLeft } from "@/components/icons";

export const metadata: Metadata = {
  title: "Clients & Ongoing Contracts",
  description:
    "Explore the verified corporate and institutional client portfolio of Target Environmental Services Company (Pvt) Ltd. Serving Bandaranaike International Airport (BIA), government ministries, state hospitals, and universities.",
};

export default function ClientsPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-[#F0F4FA] to-white py-14 sm:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Breadcrumb / Back Navigation */}
          <div className="mb-6 flex items-center justify-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B3B8B] bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-2xs hover:bg-[#F0F4FA] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#1B3B8B] text-xs font-bold mb-4 border border-[#1B3B8B]/15 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#D9252A]" />
            <span>National Enterprise &amp; Institutional Clients</span>
          </div>

          <h1 className="fluid-h1 font-black text-[#0F1E36] tracking-tight max-w-4xl mx-auto">
            Our Complete Client List &amp; Major Contracts
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Target Environmental Services Company (Pvt) Ltd. manages ongoing environmental, hospital, airport, and academic facility operations. Browse our official verified contracts below.
          </p>
        </div>
      </section>

      {/* Full Client Contracts Portfolio with Category Filters and All 11 Verified Clients */}
      <ClientContracts
        isHomeView={false}
        title="Verified Ongoing Institutional Contracts"
        subtitle="Every facility is serviced by permanent, uniformed, and police background-checked personnel under direct supervisory control."
      />

      {/* Final Action CTA */}
      <CTASection />
    </main>
  );
}
