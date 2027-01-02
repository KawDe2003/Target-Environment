import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { ArrowLeft, ShieldCheck, Mail, Phone, MapPin } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy | Target Environmental Services",
  description:
    "Privacy Policy for Target Environmental Services Company (Pvt) Ltd. Explaining how we collect, use, and protect customer lead and booking information in accordance with Sri Lanka personal data protection standards.",
  alternates: { canonical: "https://targetenviro.com/privacy" },
  openGraph: {
    title: "Privacy Policy | Target Environmental Services",
    description: "Our commitment to protecting your personal information and booking details.",
    url: "https://targetenviro.com/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy" }]} />
      <section className="bg-gradient-to-b from-[#F8FAFC] to-white py-14 sm:py-20 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#0F2557] hover:text-[#0B1B3D] transition-colors bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-2xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>

          <h1 className="fluid-h1 font-black text-[#0B1B3D] tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Last Updated: November 2026 • Target Environmental Services Company (Pvt) Ltd.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-slate-700 text-sm leading-relaxed">
          <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#0F2557]/15 flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-[#0F2557] shrink-0 mt-0.5" />
            <p className="text-xs text-slate-700">
              Target Environmental Services Company (Pvt) Ltd. respects your privacy. We collect only the information required to assess, schedule, and execute your residential or commercial cleaning service in Sri Lanka.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#0B1B3D] font-heading mb-2">
              1. Information We Collect
            </h2>
            <p className="mb-2">When you submit an inquiry, request a quote, or contact us via WhatsApp, we may collect:</p>
            <ul className="list-disc pl-5 space-y-1 text-xs">
              <li><strong>Contact Information:</strong> Your full name, phone number, and optional email address.</li>
              <li><strong>Property Details:</strong> Property type (house, apartment, office), layout size, and approximate area in Colombo.</li>
              <li><strong>Scheduling Data:</strong> Preferred cleaning dates and special access or stain removal instructions.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#0B1B3D] font-heading mb-2">
              2. How We Use Your Information
            </h2>
            <p className="mb-2">We use collected details solely for:</p>
            <ul className="list-disc pl-5 space-y-1 text-xs">
              <li>Calculating and delivering your tailored cleaning quotation.</li>
              <li>Coordinating cleaning crew arrivals and dispatch logistics from our Colombo 14 depot.</li>
              <li>Customer service communication regarding service confirmation or follow-up inspections.</li>
            </ul>
            <p className="mt-2 text-xs font-semibold text-[#0B1B3D]">
              We never sell, rent, trade, or share your contact details with external third-party marketing companies.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#0B1B3D] font-heading mb-2">
              3. Data Retention &amp; Security
            </h2>
            <p className="text-xs">
              All communications conducted via WhatsApp or direct phone remain between the client and our authorized operations management. Form inputs are transmitted securely over SSL/TLS encryption. We retain client records only as long as necessary to fulfill active service contracts and accounting compliance.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#0B1B3D] font-heading mb-2">
              4. Your Rights &amp; Data Erasure
            </h2>
            <p className="text-xs">
              Under Sri Lanka&apos;s Personal Data Protection framework, you may request to view, correct, or permanently erase your contact information from our active records at any time by contacting our operations manager.
            </p>
          </div>

          <div className="pt-6 border-t border-slate-200">
            <h2 className="text-base font-bold text-[#0B1B3D] font-heading mb-2">
              5. Contact Us Regarding Privacy
            </h2>
            <div className="bg-[#F8FAFC] p-4 rounded-xl border border-slate-200 space-y-1.5 text-xs">
              <p><strong>Company:</strong> Target Environmental Services Company (Pvt) Ltd.</p>
              <p><strong>Address:</strong> No. 38, Jethawana Road, Colombo 14, Sri Lanka</p>
              <p><strong>Phone:</strong> 011 436 1614 / 077 788 8637</p>
              <p><strong>Email:</strong> target@sltnet.lk</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
