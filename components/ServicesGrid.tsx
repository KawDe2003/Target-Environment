import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "@/components/icons";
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
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-100 text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>Complete Cleaning Solutions</span>
          </div>
          <h2 className="fluid-h2 font-extrabold text-[#0F172A] tracking-tight">
            {title}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* 8-Card Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedServices.map((service) => {
            const IconComponent = getServiceIcon(service.iconName);

            return (
              <div
                key={service.id}
                className="group relative flex flex-col justify-between p-6 rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:border-teal-300 hover:bg-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div>
                  {/* Icon & Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-teal-100/70 text-[#0D9488] group-hover:bg-[#0D9488] group-hover:text-white flex items-center justify-center transition-colors duration-300 shadow-xs">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-extrabold text-teal-800 bg-teal-50 border border-teal-200/60 px-2.5 py-1 rounded-full">
                      From {service.startingPrice}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-[#0F172A] mb-2 font-heading group-hover:text-[#0D9488] transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed line-clamp-3">
                    {service.shortDesc}
                  </p>
                </div>

                {/* Footer Link & Ideal For */}
                <div className="pt-4 border-t border-slate-200/60 mt-2">
                  <span className="text-[11px] text-slate-500 block mb-3 line-clamp-1">
                    <strong className="text-slate-700">Ideal for:</strong> {service.idealFor}
                  </span>

                  <Link
                    href={`/services#${service.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D9488] group-hover:text-[#0F766E] group-hover:translate-x-0.5 transition-all"
                  >
                    <span>View Scope &amp; Book</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Callout */}
        <div className="mt-12 text-center">
          <p className="text-sm text-slate-600 mb-3">
            Looking for a custom scope or ongoing corporate facility contract?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#0D9488] hover:text-[#0F766E] hover:underline"
          >
            <span>Request a customized facility inspection in Colombo</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
