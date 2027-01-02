import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import FaqList from "@/components/FaqList";
import { FAQS } from "@/data/faqs";
import { SITE_INFO } from "@/lib/siteConfig";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "FAQ | Target Environmental Services, Colombo",
  description: `Answers to common questions about our cleaning quotes, 30 km Greater Colombo coverage, trained staff, eco-safe products, and 24-hour guarantee.`,
  alternates: { canonical: "https://targetenviro.com/faq" },
  openGraph: {
    title: "FAQ | Target Environmental Services, Colombo",
    description: `Common questions about cleaning quotes, coverage, safety, and payment. ${SITE_INFO.coverage}`,
    url: "https://targetenviro.com/faq",
    locale: "en_LK",
    type: "website",
  },
};

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="bg-gradient-to-b from-[#F8FAFC] to-white py-8 sm:py-12 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-semibold text-[#0F2557] bg-white px-4 py-2 rounded-full border border-slate-200 shadow-2xs hover:bg-[#F8FAFC] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#0B1B3D] tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-600">
            Quick answers about quotes, bookings, coverage, and our cleaning service.
          </p>
        </div>
      </section>

      <FaqList />
    </main>
  );
}
