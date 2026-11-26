"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Check, ServiceIcon, MessageSquare } from "@/components/icons";
import { SERVICES, SITE_CONFIG } from "@/lib/config";
import Reveal from "@/components/Reveal";
import MobileCarouselIndicators from "@/components/MobileCarouselIndicators";

interface ServicesGridProps {
  isHomeTeaser?: boolean;
  title?: string;
  subtitle?: string;
}

export default function ServicesGrid({
  isHomeTeaser = false,
  title = "Our 8 Professional Cleaning Services in Colombo",
  subtitle = "Tailored for private residences, luxury condominiums, commercial headquarters, and institutional facilities across Colombo 01–15.",
}: ServicesGridProps) {
  const [filter, setFilter] = useState<string>("All");
  const teaserScrollRef = useRef<HTMLDivElement>(null);

  const categories = [
    { id: "All", label: "All 8 Services" },
    { id: "Residential", label: "Home & Move-In" },
    { id: "Commercial", label: "Office & Facilities" },
    { id: "Specialty", label: "Deep & Restoration" },
  ];

  const filteredServices = SERVICES.filter((s) => {
    if (filter === "All") return true;
    if (filter === "Residential") {
      return (
        s.id === "residential-house-cleaning" ||
        s.id === "move-in-move-out-cleaning" ||
        s.id === "window-glass-cleaning"
      );
    }
    if (filter === "Commercial") {
      return (
        s.id === "office-commercial-cleaning" ||
        s.id === "post-construction-cleaning" ||
        s.id === "disinfection-sanitization"
      );
    }
    if (filter === "Specialty") {
      return (
        s.id === "deep-cleaning" ||
        s.id === "carpet-upholstery-cleaning" ||
        s.id === "disinfection-sanitization"
      );
    }
    return true;
  });

  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");

  // HOME TEASER VIEW: Condensed, fast-scannable 8-grid with link to /services
  if (isHomeTeaser) {
    return (
      <section className="py-10 sm:py-16 md:py-24 bg-white border-b border-slate-200 scroll-mt-20" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8FAFC] text-[#0F2557] text-xs font-bold mb-3 border border-[#E2E8F0]">
              <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
              <span>Commercial &amp; Residential Scope</span>
            </div>

            <h2 className="fluid-h2 font-black text-[#0B1B3D] tracking-tight">
              {title}
            </h2>

            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* Mobile Swipe Hint */}
          <div className="sm:hidden flex items-center justify-between text-xs text-slate-500 mb-3 px-1">
            <span className="font-semibold">Swipe to explore 8 specialized services</span>
            <span className="text-[#0F2557] font-bold text-[11px]">8 Services →</span>
          </div>

          {/* 8 Services: Horizontal Swipe Carousel on Mobile (<640px), Grid on Tablet & Desktop */}
          <div
            ref={teaserScrollRef}
            className="flex overflow-x-auto snap-x snap-mandatory gap-3 sm:gap-6 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 mb-2 sm:mb-12 scrollbar-none"
          >
            {SERVICES.map((service, idx) => (
              <Reveal key={service.id} delayMs={idx * 50} className="shrink-0 w-[72vw] max-w-[275px] sm:w-auto snap-center h-full">
                <Link
                  href={`/services/${service.id}`}
                  prefetch={true}
                  className="group rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#0F2557]/50 hover:bg-white shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between h-full overflow-hidden"
                >
                  <div>
                    {/* 16:9 Photographic Header Banner */}
                    <div className="relative w-full h-32 sm:h-40 bg-slate-100 overflow-hidden border-b border-[#E2E8F0]">
                      <Image
                        src={service.image || "/images/after-kitchen.jpg"}
                        alt={`${service.title} in Colombo`}
                        fill
                        sizes="(max-width: 640px) 70vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-2.5 left-2.5 w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/95 backdrop-blur-xs text-[#0F2557] flex items-center justify-center shadow-md border border-white/60 group-hover:bg-[#0F2557] group-hover:text-white transition-all duration-200">
                        <ServiceIcon iconName={service.iconName} className="w-4 h-4 sm:w-5 sm:h-5 transition-colors" />
                      </div>
                    </div>

                    <div className="p-4 sm:p-6 pb-2">
                      <h3 className="text-sm sm:text-base font-bold text-[#0B1B3D] font-heading mb-1.5 sm:mb-2 group-hover:text-[#0F2557] transition-colors leading-snug">
                        {service.title}
                      </h3>

                      <p className="text-xs text-slate-500 leading-relaxed min-h-[38px] sm:min-h-[44px] mb-2 line-clamp-2">
                        {service.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-2.5 sm:pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs">
                    <span className="font-extrabold text-[#0F2557] text-[11px] sm:text-xs">
                      Free Custom Quote
                    </span>
                    <span className="inline-flex items-center text-slate-500 group-hover:text-[#DC2626] font-semibold text-[11px] transition-colors">
                      <span>Details</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform duration-200 group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <MobileCarouselIndicators containerRef={teaserScrollRef} total={SERVICES.length} className="mb-6" />

          {/* CTA Link to Full /services page */}
          <div className="text-center">
            <Link
              href="/services"
              prefetch={true}
              className="group btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 sm:px-8 py-4 rounded-xl font-bold text-sm sm:text-base text-white bg-[#0F2557] hover:bg-[#0B1B3D] shadow-md hover:shadow-xl transition-all duration-300 active:scale-95"
            >
              <span>Explore All 8 Services &amp; Full Scope</span>
              <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  // FULL VIEW (on /services or when isHomeTeaser is false)
  return (
    <section className="py-10 sm:py-16 md:py-24 bg-white border-b border-slate-200 scroll-mt-20" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8FAFC] text-[#0F2557] text-xs font-bold mb-3 border border-[#E2E8F0]">
            <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
            <span>Commercial &amp; Residential Scope</span>
          </div>

          <h2 className="fluid-h2 font-black text-[#0B1B3D] tracking-tight">
            {title}
          </h2>

          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-150 btn-pressable ${
                filter === cat.id
                  ? "bg-[#0F2557] text-white shadow-xs scale-102"
                  : "bg-[#F8FAFC] text-[#0F2557] hover:bg-[#E2EAF8] border border-[#E2E8F0]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const serviceWaUrl = hasWa
              ? `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
                  `Hello Target Environmental Services! I would like to book "${service.title}" in Colombo.`
                )}`
              : "/contact";

            return (
              <div
                key={service.id}
                className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col justify-between hover:border-[#0F2557]/40 hover:bg-white hover:shadow-md card-hover-lift transition-all duration-200 overflow-hidden group"
              >
                <div>
                  {/* 16:9 Photographic Header Banner */}
                  <div className="relative w-full h-44 bg-slate-100 overflow-hidden border-b border-[#E2E8F0]">
                    <Image
                      src={service.image || "/images/after-kitchen.jpg"}
                      alt={`${service.title} in Colombo`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-white/95 backdrop-blur-xs text-[#0F2557] flex items-center justify-center shadow-md border border-white/60">
                      <ServiceIcon iconName={service.iconName} className="w-5 h-5 text-[#0F2557]" />
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-bold text-[#0B1B3D] font-heading mb-2 leading-snug">
                      {service.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {service.shortDesc}
                    </p>

                    <div className="space-y-1.5 mb-2 text-xs">
                      {service.features.slice(0, 3).map((f, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#16A34A] shrink-0 mt-0.5" />
                          <span className="text-slate-600">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-4 border-t border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-500 block font-bold uppercase tracking-wider">Quotation</span>
                    <span className="text-sm font-black text-[#0F2557] font-heading">{service.startingPrice}</span>
                  </div>

                  <a
                    href={serviceWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      if (typeof window !== "undefined") {
                        e.preventDefault();
                        window.open(serviceWaUrl, "_blank", "noopener,noreferrer");
                      }
                    }}
                    className="px-3.5 py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-2xs"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Inquire</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
