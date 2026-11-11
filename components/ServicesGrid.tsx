import React from "react";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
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
  const displayedServices = limit ? SERVICES.slice(0, limit) : SERVICES;

  return (
    <section className="py-16 md:py-24 bg-white" id="services-overview">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (No Eyebrow) */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="fluid-h2 font-extrabold text-[#1C2B2A] tracking-tight">
            {title}
          </h2>
          <p className="mt-3 text-base text-[#1C2B2A]/80 leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Flatter, Icon-Led List Layout (Visually distinct from boxed pricing cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 divide-y md:divide-y-0 divide-slate-100">
          {displayedServices.map((service, index) => {
            const IconComponent = getServiceIcon(service.iconName);

            return (
              <div
                key={service.id}
                className="pt-6 md:pt-0 flex items-start gap-5 group"
              >
                {/* Flat Minimal Icon Container */}
                <div className="w-14 h-14 rounded-xl bg-[#EAF6F2] text-[#0B5351] flex items-center justify-center shrink-0 group-hover:bg-[#0B5351] group-hover:text-white transition-colors duration-200">
                  <IconComponent className="w-7 h-7" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <h3 className="text-lg font-bold text-[#1C2B2A] font-heading group-hover:text-[#0B5351] transition-colors">
                      {service.title}
                    </h3>
                    <span className="text-xs font-semibold text-[#0B5351] bg-[#EAF6F2] px-2.5 py-0.5 rounded-full">
                      From {service.startingPrice}
                    </span>
                  </div>

                  <p className="text-sm text-[#1C2B2A]/75 mb-3 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-slate-500">
                      <strong className="text-[#1C2B2A]">Best for:</strong> {service.idealFor.split(",")[0]}
                    </span>
                    <Link
                      href={`/services#${service.id}`}
                      className="font-bold text-[#0B5351] hover:underline inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Details &amp; Checklist</span>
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
