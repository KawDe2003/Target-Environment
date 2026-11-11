import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES, SITE_CONFIG } from "@/lib/config";
import { getServiceIcon, Check, Clock, ArrowRight, Sparkles, MessageSquare, ShieldCheck } from "@/components/icons";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Professional Cleaning Services in Colombo",
  description:
    "Explore our 8 eco-friendly cleaning services: Residential House Cleaning, Office Cleaning, Deep Cleaning, Move-In/Out Handover, Carpet Shampooing, Post-Construction, Disinfection, and Window Washing across Colombo.",
};

export default function ServicesPage() {
  const cleanWaNumber = SITE_CONFIG.contact.whatsappNumber.replace(/[^0-9]/g, "");

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-teal-50 to-white py-16 md:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100/70 text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>Comprehensive Solutions</span>
          </div>
          <h1 className="fluid-h1 font-extrabold text-[#0F172A] tracking-tight max-w-4xl mx-auto">
            Our Cleaning Services in Colombo
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Every service is executed with hospital-grade non-toxic supplies, industrial HEPA vacuums, and full liability coverage. Select any service below to explore the detailed checklist.
          </p>

          {/* Quick jump navigation pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
            {SERVICES.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="px-3.5 py-1.5 rounded-full bg-white hover:bg-[#0D9488] hover:text-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-xs transition-colors"
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 8 Detailed Service Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {SERVICES.map((service, index) => {
          const Icon = getServiceIcon(service.iconName);
          const isEven = index % 2 === 0;

          const serviceWaUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
            `Hello Target Environment Services! I would like to book or get a quote for "${service.title}" in Colombo.`
          )}`;

          return (
            <section
              key={service.id}
              id={service.id}
              className="scroll-mt-28 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-md transition-shadow hover:shadow-xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left/Main Column */}
                <div className="lg:col-span-8 space-y-6">
                  {/* Title & Icon Header */}
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-teal-50 text-[#0D9488] flex items-center justify-center shrink-0 shadow-xs">
                      <Icon className="w-8 h-8" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-xs font-extrabold text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200/60">
                          From {service.startingPrice}
                        </span>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          <span>Est. {service.turnaroundTime}</span>
                        </span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] font-heading">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  {/* Long Description */}
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {service.fullDesc}
                  </p>

                  {/* Key Highlights */}
                  <div>
                    <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-400 mb-3">
                      Key Service Highlights
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                      {service.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2 text-slate-700">
                          <Check className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* What's Included Breakdowns */}
                  <div className="pt-4 border-t border-slate-100">
                    <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-400 mb-4">
                      What&apos;s Included In This Scope
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {service.whatsIncluded.map((cat, cIdx) => (
                        <div key={cIdx} className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                          <h4 className="font-bold text-xs sm:text-sm text-slate-900 mb-2 font-heading">
                            {cat.title}
                          </h4>
                          <ul className="space-y-1.5 text-xs text-slate-600">
                            {cat.items.map((item, iIdx) => (
                              <li key={iIdx} className="flex items-start gap-1.5">
                                <span className="text-[#0D9488] font-bold">•</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Action & Booking Card */}
                <div className="lg:col-span-4 bg-slate-50 rounded-2xl p-6 border border-slate-200/80 flex flex-col justify-between h-full">
                  <div className="space-y-4 mb-6">
                    <div className="p-3 bg-white rounded-xl border border-slate-200">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                        Ideal Candidates
                      </span>
                      <p className="text-xs text-slate-700 font-medium">
                        {service.idealFor}
                      </p>
                    </div>

                    <div className="p-3 bg-white rounded-xl border border-slate-200">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                        Colombo Service Coverage
                      </span>
                      <p className="text-xs text-slate-700">
                        Available in Kotahena, Pettah, Fort, Kollupitiya, Cinnamon Gardens, Dehiwala &amp; nearby.
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-emerald-800 bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
                      <ShieldCheck className="w-4 h-4 text-[#22C55E] shrink-0" />
                      <span className="font-semibold">Covered under 24h free re-clean guarantee</span>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <Link
                      href={`/pricing?service=${service.id}`}
                      className="w-full py-3 px-4 rounded-xl font-bold text-xs text-slate-900 bg-[#F59E0B] hover:bg-[#D97706] shadow-sm flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span>Book Online Quote</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    <a
                      href={serviceWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-4 rounded-xl font-semibold text-xs text-[#0F766E] bg-teal-50 hover:bg-teal-100 border border-teal-200 flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 text-[#22C55E]" />
                      <span>Inquire via WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CTASection />
    </main>
  );
}
