import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import { SITE_INFO } from "@/lib/config";

export const metadata: Metadata = {
  title: "Sri Lanka's No. 01 Cleaning Service | Target Environmental Services",
  description: `Sri Lanka's No. 01 cleaning service since 1999. ${SITE_INFO.name} provides home, office, hospital, and commercial cleaning. ${SITE_INFO.coverage} 550+ permanent staff.`,
  keywords: [
    "Sri Lanka No 01 cleaning service",
    "cleaning services Colombo",
    "house cleaning Colombo",
    "office cleaning Sri Lanka",
    "commercial cleaning Colombo",
    "deep cleaning Colombo",
    "carpet cleaning Colombo",
    "hospital cleaning Sri Lanka",
    "Target Environmental Services",
  ],
  alternates: { canonical: "https://targetenviro.com" },
  openGraph: {
    title: "Sri Lanka's No. 01 Cleaning Service | Target Environmental Services",
    description: `Sri Lanka's No. 01 cleaning service. 550+ permanent staff providing home, office, hospital, and commercial cleaning. ${SITE_INFO.coverage}`,
    url: "https://targetenviro.com",
    locale: "en_LK",
    type: "website",
    images: [{ url: "/images/og-preview.png", width: 1200, height: 630, alt: "Target Environmental Services Colombo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cleaning Services in Colombo | Target Environmental Services",
    description: `Trusted home, office, and commercial cleaning in Colombo since 1999. ${SITE_INFO.coverage}`,
    images: ["/images/og-preview.png"],
  },
};

const QUICK_PAGES = [
  { label: "Services", href: "/services" },
  { label: "Price Estimator", href: "/pricing" },
  { label: "Clients", href: "/clients" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function Home() {
  return (
    <main className="bg-white">
      <Hero />

      {/* Compact single-row page navigation strip */}
      <nav
        aria-label="Explore sections"
        className="bg-[#F8FAFC] border-b border-slate-200 py-4 px-4"
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {QUICK_PAGES.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-xs sm:text-sm font-semibold text-[#0F2557] hover:border-[#0F2557]/50 hover:text-[#DC2626] transition-colors shadow-2xs"
            >
              <span>{item.label}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ))}
        </div>
      </nav>
    </main>
  );
}
