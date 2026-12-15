import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, MessageSquare, Mail } from "lucide-react";
import Hero from "@/components/Hero";
import { SITE_CONFIG, getWhatsAppUrl, getEmailUrl } from "@/lib/config";

export const metadata: Metadata = {
  title: "Commercial, Hospital & Residential Cleaning Services in Colombo | Target Environmental Services",
  description:
    "Established in 1999. Target Environmental Services Company (Pvt) Ltd. provides professional commercial, hospital, university, and residential cleaning in Colombo 14, Sri Lanka. 550+ permanent staff.",
  alternates: { canonical: "https://target-env.vercel.app" },
};

const SITE_PAGES = [
  {
    title: "Our Services",
    desc: "Residential, office, hospital, deep cleaning, and sanitization across Colombo.",
    href: "/services",
    cta: "View Services",
  },
  {
    title: "Packages & Quote",
    desc: "Quick inquiry form and service packages with clear inclusions.",
    href: "/pricing",
    cta: "Get a Quote",
  },
  {
    title: "Clients & Results",
    desc: "Our institutional, hospital, airport, and corporate clients.",
    href: "/clients",
    cta: "View Clients",
  },
  {
    title: "About Us",
    desc: "Established in 1999. Our team, vision, and mission.",
    href: "/about",
    cta: "About Us",
  },
  {
    title: "Contact Us",
    desc: "Send a quick enquiry or reach our Colombo 14 team directly.",
    href: "/contact",
    cta: "Contact Us",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* 1. Simple Hero */}
      <Hero />

      {/* 2. Simple Pages Structure */}
      <section className="py-12 sm:py-16 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="fluid-h2 font-bold text-[#0B1B3D]">
              Explore Our Website
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              {SITE_CONFIG.contact.coverageSummary}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {SITE_PAGES.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="group flex flex-col justify-between p-6 rounded-2xl bg-white border border-slate-200 hover:border-[#0F2557]/40 hover:shadow-sm transition-all"
              >
                <div>
                  <h3 className="text-base font-bold text-[#0B1B3D] group-hover:text-[#DC2626] transition-colors">
                    {page.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {page.desc}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2557] group-hover:text-[#DC2626]">
                  <span>{page.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Simple 1-Click Contact Strip */}
      <section className="py-10 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-lg sm:text-xl font-bold text-[#0B1B3D]">
            Need a Quick Quote?
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-600">
            Reach our team in one click.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F2557] text-white text-xs sm:text-sm font-semibold hover:bg-[#0B1B3D] transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call 011 436 1614</span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#16A34A] text-white text-xs sm:text-sm font-semibold hover:bg-[#15803D] transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp {SITE_CONFIG.contact.whatsappDisplay}</span>
            </a>
            <a
              href={getEmailUrl()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 bg-white text-[#0B1B3D] text-xs sm:text-sm font-semibold hover:bg-slate-50 transition-colors"
            >
              <Mail className="w-4 h-4 text-[#0F2557]" />
              <span>Email Us</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
