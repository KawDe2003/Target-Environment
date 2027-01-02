import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SERVICES, getWhatsAppUrl } from "@/lib/config";
import { ServiceIcon, Check, Clock, ArrowRight, MessageSquare } from "@/components/icons";
import CTASection from "@/components/CTASection";
import MiniFaq from "@/components/MiniFaq";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "8 Professional Cleaning & Sanitization Services in Colombo | Target Environmental Services",
  description:
    "Target Environmental Services offers 8 professional cleaning services across Colombo, Sri Lanka: residential house cleaning, office & commercial cleaning, deep cleaning, move-in/out, carpet & upholstery, post-construction cleanup, disinfection fogging, and window washing. Eco-friendly, vetted staff.",
  keywords: [
    "cleaning services Colombo Sri Lanka",
    "residential cleaning Colombo",
    "office cleaning Sri Lanka",
    "hospital cleaning Colombo",
    "deep cleaning Colombo",
    "move out cleaning Sri Lanka",
    "carpet cleaning Colombo",
    "post construction cleaning Sri Lanka",
    "disinfection fogging Colombo",
    "eco cleaning services Sri Lanka",
  ],
  alternates: { canonical: "https://targetenviro.com/services" },
  openGraph: {
    title: "8 Professional Cleaning & Sanitization Services in Colombo | Target Environmental Services",
    description: "8 eco-friendly cleaning services — homes, offices, hospitals, and universities across Greater Colombo. Vetted staff, satisfaction guaranteed.",
    url: "https://targetenviro.com/services",
    locale: "en_LK",
    type: "website",
    images: [
      {
        url: "/images/og-preview.png",
        width: 1200,
        height: 630,
        alt: "8 Professional Cleaning Services in Colombo — Target Environmental Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "8 Professional Cleaning & Sanitization Services in Colombo | Target Environmental Services",
    description: "8 professional cleaning services across Colombo. Vetted staff, satisfaction guaranteed.",
    images: ["/images/og-preview.png"],
  },
};

export default function ServicesPage() {
  const hasWa = true;

  return (
    <main className="min-h-screen bg-slate-50">
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]} />
      {/* Page Header with Back to Home Link */}
      <section className="bg-gradient-to-b from-[#F8FAFC] to-white py-8 sm:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#0F2557] hover:text-[#0B1B3D] transition-colors bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-2xs"
            >
              <span>&larr; Back to Home</span>
            </Link>
          </div>

          <h1 className="fluid-h1 font-bold text-[#0B1B3D] tracking-tight max-w-4xl mx-auto">
            Services Across Colombo and Greater Colombo
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#0B1B3D]/80 max-w-2xl mx-auto leading-relaxed">
            Our 550+ permanent, trained team maintains airports, hospitals, ministries, universities and private properties across Greater Colombo.
          </p>
          <p className="mt-2 text-xs sm:text-sm font-medium text-slate-600">
            Serving Colombo and Greater Colombo within a 30 km radius.
          </p>

          {/* Quick jump navigation pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
            {SERVICES.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="px-3.5 py-1.5 rounded-full bg-white hover:bg-[#0F2557] hover:text-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-xs transition-colors"
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 8 Detailed Service Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-8 sm:space-y-16">
        {SERVICES.map((service, sIdx) => {
          const serviceWaUrl = hasWa
            ? getWhatsAppUrl(
                `Hello Target Environmental Services! I would like to inquire about "${service.title}".`
              )
            : "/contact";

          return (
            <section
              key={service.id}
              id={service.id}
              className="scroll-mt-28 bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-10 border border-slate-200 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
                {/* Left/Main Column */}
                <div className="lg:col-span-8 space-y-4 sm:space-y-6">
                  {/* Service Photographic Showcase */}
                  <div className="relative w-full h-40 sm:h-64 rounded-xl sm:rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-2xs group">
                    <Image
                      src={service.image || "/images/after-kitchen.jpg"}
                      alt={`${service.title} in Colombo`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className="object-cover group-hover:scale-102 transition-transform duration-500"
                      priority={sIdx < 2}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B3D]/70 via-black/10 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs">
                      <span className="font-bold bg-[#0F2557]/80 backdrop-blur-xs px-3 py-1 rounded-full border border-white/20">
                        Target Environmental Field Operations
                      </span>
                      <span className="hidden sm:inline font-medium text-slate-200">
                        Hospital-Grade Equipment &amp; Eco Solutions
                      </span>
                    </div>
                  </div>

                  {/* Title & Icon Header */}
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#F8FAFC] text-[#0F2557] flex items-center justify-center shrink-0 shadow-xs border border-slate-200">
                      <ServiceIcon iconName={service.iconName} className="w-8 h-8" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-xs font-extrabold text-[#0F2557] bg-[#F8FAFC] px-2.5 py-0.5 rounded-full border border-[#0F2557]/20">
                          {service.startingPrice}
                        </span>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-500" />
                          <span>Est. {service.turnaroundTime}</span>
                        </span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B3D] font-heading">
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
                    <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-500 mb-3">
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
                  <div className="space-y-4 pt-2">
                    <h3 className="text-xs uppercase font-extrabold tracking-wider text-slate-500">
                      Detailed Task Checklist
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {service.whatsIncluded.map((group, gIdx) => (
                        <div
                          key={gIdx}
                          className={`p-4 rounded-2xl bg-[#F8FAFC]/60 border border-slate-200/80 ${
                            service.whatsIncluded.length === 1 ? "md:col-span-2" : ""
                          }`}
                        >
                          <h4 className="text-xs font-bold text-[#0B1B3D] mb-2 font-heading">
                            {group.title}
                          </h4>
                          <ul className="space-y-1.5 text-xs text-slate-600">
                            {group.items.map((item, iIdx) => (
                              <li key={iIdx} className="flex items-start gap-2">
                                <span className="text-[#0F2557] font-bold">•</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Summary & Booking Box */}
                <div className="lg:col-span-4 bg-[#F8FAFC]/40 rounded-2xl p-6 border border-slate-200 space-y-5 lg:sticky lg:top-24">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                      Ideal Target Property
                    </span>
                    <p className="text-xs text-slate-700 font-medium leading-relaxed">
                      {service.idealFor}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-200/60">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                      Quotation
                    </span>
                    <span className="text-2xl font-black text-[#0B1B3D] font-heading block">
                      Custom Quotation
                    </span>
                    <span className="text-[11px] text-slate-500 block mt-0.5">
                      Tailored to your space • All equipment and detergents included
                    </span>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <Link
                      href={`/pricing?service=${service.id}`}
                      className="w-full min-h-[44px] py-2.5 px-4 rounded-xl font-bold text-xs text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-sm flex items-center justify-center gap-2 text-center transition-all"
                    >
                      <span>Get Instant Quote</span>
                      <ArrowRight className="w-3.5 h-3.5 text-white" />
                    </Link>

                    {hasWa ? (
                      <a
                        href={serviceWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full min-h-[44px] py-2.5 px-4 rounded-xl font-semibold text-xs text-[#0F2557] bg-white hover:bg-[#F8FAFC] border border-[#0F2557]/30 flex items-center justify-center gap-2 text-center transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-[#22C55E]" />
                        <span>Chat via WhatsApp</span>
                      </a>
                    ) : (
                      <Link
                        href="/contact"
                        className="w-full min-h-[44px] py-2.5 px-4 rounded-xl font-semibold text-xs text-[#0F2557] bg-white hover:bg-[#F8FAFC] border border-[#0F2557]/30 flex items-center justify-center gap-2 text-center transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-[#0F2557]" />
                        <span>Contact Our Office</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* 3-Question Mini FAQ */}
      <MiniFaq />

      {/* CTA Section */}
      <CTASection />
    </main>
  );
}
