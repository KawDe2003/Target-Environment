import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, MessageSquare, Mail } from "lucide-react";
import Hero from "@/components/Hero";
import { SITE_CONFIG, getWhatsAppUrl, getEmailUrl } from "@/lib/config";

export const metadata: Metadata = {
  title: "Commercial, Hospital & Residential Cleaning Services in Colombo | Target Environmental Services",
  description:
    "Established in 1999. Target Environmental Services Company (Pvt) Ltd. provides commercial, hospital, university, and residential cleaning in Colombo 14, Sri Lanka.",
  alternates: { canonical: "https://target-env.vercel.app" },
};

const PAGE_LINKS = [
  {
    num: "01",
    title: "Services",
    summary: "Homes, offices, hospitals, deep cleaning, carpets, and sanitization.",
    href: "/services",
  },
  {
    num: "02",
    title: "Packages & Quote",
    summary: "Quick quote form and service packages with clear inclusions.",
    href: "/pricing",
  },
  {
    num: "03",
    title: "Clients & Results",
    summary: "Airports, state hospitals, ministries, universities, and corporate sites.",
    href: "/clients",
  },
  {
    num: "04",
    title: "About Us",
    summary: "Founded in 1999 in Colombo 14. Our leadership, vision, and 550+ team.",
    href: "/about",
  },
  {
    num: "05",
    title: "Contact Us",
    summary: "Send an enquiry or reach our Colombo 14 office directly.",
    href: "/contact",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* 1. Hero */}
      <Hero />

      {/* 2. Clean Editorial Directory (Pages Structure) */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Intro */}
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#DC2626]">
              Since 1999 &middot; Colombo 14
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1B3D] leading-snug">
              Practical, reliable cleaning for homes and institutions.
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {SITE_CONFIG.contact.coverageSummary} Choose a section to view our services, request a quote, or contact our team.
            </p>
          </div>

          {/* Right Column: Clean Lined List */}
          <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
            {PAGE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center justify-between gap-4 py-4 sm:py-5 px-2 hover:bg-[#F8FAFC] transition-colors"
              >
                <div className="flex items-baseline gap-4 sm:gap-6">
                  <span className="text-xs font-mono font-bold text-slate-400 group-hover:text-[#DC2626] transition-colors">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#0B1B3D] group-hover:text-[#DC2626] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      {item.summary}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 group-hover:text-[#0F2557] group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Direct Contact Bar */}
      <section className="py-10 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#0B1B3D]">
              Speak directly with our Colombo 14 team
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              {SITE_CONFIG.contact.workingHours}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#0F2557] text-white text-xs sm:text-sm font-semibold hover:bg-[#0B1B3D] transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>011 436 1614</span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#16A34A] text-white text-xs sm:text-sm font-semibold hover:bg-[#15803D] transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
            <a
              href={getEmailUrl()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-slate-300 bg-white text-[#0B1B3D] text-xs sm:text-sm font-semibold hover:bg-slate-50 transition-colors"
            >
              <Mail className="w-4 h-4 text-[#0F2557]" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
