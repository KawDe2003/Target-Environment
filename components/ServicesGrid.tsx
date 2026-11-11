"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Check, ServiceIcon, MessageSquare, ChevronDown, ChevronUp, X } from "@/components/icons";
import { SERVICES, SITE_CONFIG, type ServiceItem } from "@/lib/config";

interface ServicesGridProps {
  showAll?: boolean;
  limit?: number;
  title?: string;
  subtitle?: string;
}

export default function ServicesGrid({
  limit,
  title = "Our 8 Professional Cleaning Services in Colombo",
  subtitle = "Tailored for private homes, high-rise condominiums, corporate offices, and institutional facilities across Colombo 01–15.",
}: ServicesGridProps) {
  const [filter, setFilter] = useState<string>("All");
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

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

  const displayedServices = limit ? filteredServices.slice(0, limit) : filteredServices;

  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");

  const handleBookService = (serviceTitle: string) => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-16 md:py-24 bg-white scroll-mt-20 border-b border-slate-200" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF6F2] text-[#0B5351] text-xs font-bold mb-3 border border-[#0B5351]/15">
            <span>Specialized Hygiene Solutions</span>
          </div>
          <h2 className="fluid-h2 font-extrabold text-[#1C2B2A] tracking-tight">
            {title}
          </h2>
          <p className="mt-3 text-base text-[#1C2B2A]/80 leading-relaxed">
            {subtitle}
          </p>

          {/* Service Category Filter Chips */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold btn-pressable transition-all duration-200 ${
                  filter === cat.id
                    ? "bg-[#0B5351] text-white shadow-xs scale-102"
                    : "bg-[#EAF6F2]/70 text-[#0B5351] hover:bg-[#EAF6F2] border border-[#0B5351]/10"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Flatter, Icon-Led List Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 divide-y md:divide-y-0 divide-slate-100">
          {displayedServices.map((service) => {
            const serviceWaUrl = hasWa
              ? `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
                  `Hello Target Environment Services! I would like to book or inquire about "${service.title}" in Colombo.`
                )}`
              : "/#contact";

            return (
              <div
                key={service.id}
                className="pt-6 md:pt-0 flex items-start gap-4 sm:gap-5 group p-5 rounded-2xl hover:bg-[#EAF6F2]/40 transition-all duration-200 animate-fade-in card-hover-lift border border-slate-100/80 bg-white shadow-2xs"
              >
                {/* Minimal Icon Container */}
                <div className="w-13 h-13 rounded-2xl bg-[#EAF6F2] text-[#0B5351] flex items-center justify-center shrink-0 group-hover:bg-[#0B5351] group-hover:text-white transition-all duration-200 shadow-2xs icon-bounce">
                  <ServiceIcon iconName={service.iconName} className="w-6 h-6" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <h3 className="text-base sm:text-lg font-bold text-[#1C2B2A] font-heading group-hover:text-[#0B5351] transition-colors">
                      {service.title}
                    </h3>
                    <span className="text-xs font-semibold text-[#0B5351] bg-[#EAF6F2] px-2.5 py-0.5 rounded-full whitespace-nowrap">
                      From {service.startingPrice}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 mb-3 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-2 border-t border-slate-100/80">
                    <span className="text-slate-500 flex items-center gap-1 text-[11px]">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>{service.turnaroundTime}</span>
                    </span>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveModalService(service)}
                        className="font-bold text-[#0B5351] hover:underline inline-flex items-center gap-1"
                      >
                        <span>Checklist</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <a
                        href={serviceWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1 rounded-lg bg-[#0B5351] hover:bg-[#083E3D] text-white font-bold text-[11px] inline-flex items-center gap-1 transition-colors"
                      >
                        <MessageSquare className="w-3 h-3 text-[#3E8E5A]" />
                        <span>Book</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Callout */}
        <div className="mt-14 pt-8 border-t border-slate-100 text-center">
          <p className="text-sm text-[#1C2B2A]/80 mb-2">
            Need customized shift timings or ongoing commercial facility maintenance in Colombo?
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#0B5351] hover:underline cursor-pointer"
          >
            <span>Request a customized facility walk-through at Jethawana Road Colombo 14</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Service Details & Checklist Modal (Single Page Experience) */}
      {activeModalService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-scale-in">
            {/* Close Button */}
            <button
              onClick={() => setActiveModalService(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-[#1C2B2A] hover:bg-slate-100 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Header */}
            <div className="flex items-start gap-4 mb-4 pr-10">
              <div className="w-12 h-12 rounded-2xl bg-[#EAF6F2] text-[#0B5351] flex items-center justify-center shrink-0">
                <ServiceIcon iconName={activeModalService.iconName} className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#0B5351] bg-[#EAF6F2] px-2.5 py-0.5 rounded-full inline-block mb-1">
                  Draft From {activeModalService.startingPrice}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#1C2B2A] font-heading">
                  {activeModalService.title}
                </h3>
              </div>
            </div>

            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              {activeModalService.fullDesc}
            </p>

            {/* Checklist */}
            <div className="mb-6 bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B5351] mb-3">
                Included Cleaning Scope &amp; Checklist
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                {activeModalService.features.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#3E8E5A] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Turnaround & Ideal For */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 text-xs">
              <div className="p-3 rounded-xl bg-[#EAF6F2]/50 border border-[#0B5351]/10">
                <strong className="text-[#0B5351] block mb-0.5">Est. Turnaround:</strong>
                <span className="text-slate-700">{activeModalService.turnaroundTime}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#EAF6F2]/50 border border-[#0B5351]/10">
                <strong className="text-[#0B5351] block mb-0.5">Recommended For:</strong>
                <span className="text-slate-700">{activeModalService.idealFor}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-slate-100">
              <a
                href={`https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
                  `Hello Target Environment Services! I would like to book "${activeModalService.title}" in Colombo.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-[#1C2B2A] bg-[#F2A341] hover:bg-[#D98C2E] shadow-sm transition-all btn-pressable"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Book This Service via WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setActiveModalService(null);
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="sm:w-auto inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl font-semibold text-xs sm:text-sm text-[#0B5351] bg-[#EAF6F2] hover:bg-[#d8ece6] transition-colors"
              >
                <span>Request Custom Quote</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}