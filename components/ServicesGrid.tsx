"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Check } from "@/components/icons";
import { SERVICES } from "@/lib/config";
import { getServiceIcon } from "@/components/icons";

interface ServicesGridProps {
  showAll?: boolean;
  limit?: number;
  title?: string;
  subtitle?: string;
}

export default function ServicesGrid({
  showAll = true,
  limit,
  title = "Our Professional Cleaning Services",
  subtitle = "Tailored for homes, apartments, corporate offices, and commercial properties throughout Colombo.",
}: ServicesGridProps) {
  const [filter, setFilter] = useState<string>("All");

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

  return (
    <section className="py-16 md:py-24 bg-white" id="services-overview">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (No Eyebrow) */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="fluid-h2 font-extrabold text-[#1C2B2A] tracking-tight">
            {title}
          </h2>
          <p className="mt-3 text-base text-[#1C2B2A]/80 leading-relaxed">
            {subtitle}
          </p>

          {/* Service Category Filter Chips (Enhanced UX) */}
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
            const IconComponent = getServiceIcon(service.iconName);

            return (
              <div
                key={service.id}
                className="pt-6 md:pt-0 flex items-start gap-4 sm:gap-5 group p-4 sm:p-5 rounded-2xl hover:bg-[#EAF6F2]/40 transition-all duration-200 animate-fade-in card-hover-lift"
              >
                {/* Flat Minimal Icon Container */}
                <div className="w-13 h-13 rounded-2xl bg-[#EAF6F2] text-[#0B5351] flex items-center justify-center shrink-0 group-hover:bg-[#0B5351] group-hover:text-white transition-all duration-200 shadow-2xs icon-bounce">
                  <IconComponent className="w-6 h-6" />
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

                  <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100/80">
                    <span className="text-slate-500 flex items-center gap-1 text-[11px]">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>{service.turnaroundTime}</span>
                    </span>
                    <Link
                      href={`/services#${service.id}`}
                      className="font-bold text-[#0B5351] hover:underline inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Checklist &amp; Book</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Callout */}
        <div className="mt-14 pt-8 border-t border-slate-100 text-center">
          <p className="text-sm text-[#1C2B2A]/80 mb-2">
            Need customized shift timings or ongoing commercial facility maintenance?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#0B5351] hover:underline"
          >
            <span>Request a customized facility walk-through in Colombo</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
