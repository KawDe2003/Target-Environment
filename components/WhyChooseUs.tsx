"use client";

import React from "react";
import {
  Leaf,
  ShieldCheck,
  DollarSign,
  Clock,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import Reveal from "@/components/Reveal";

const USPs = [
  {
    icon: ShieldCheck,
    title: "550+ Permanent Staff (No Casual Daily Hires)",
    desc: "Every cleaner deployed to your home or facility is a permanent, full-time company employee. All staff hold verified police background reports, wear official company uniforms, and are covered by liability insurance.",
    badge: "Police Vetted",
    distinction: "Permanent personnel with clean police reports",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly & Non-Toxic Solutions",
    desc: "We use certified biodegradable, plant-derived detergents without caustic aerosols, harsh chlorine, or toxic fumes. Completely safe for infants, asthma sufferers, elderly relatives, and family pets.",
    badge: "Eco-Safe Detergents",
    distinction: "Gentle on surfaces, tough on grease & dirt",
  },
  {
    icon: DollarSign,
    title: "Transparent & Itemized Quotations",
    desc: "Clear, customized quotations provided before any work begins. Tailored to your exact floor plan with zero hidden travel surcharges or surprise consumables fees across Colombo.",
    badge: "Free Quotations",
    distinction: "Itemized quotes with zero surprise extras",
  },
  {
    icon: Clock,
    title: "Flexible Shifts: 7:30 AM – 7:30 PM",
    desc: "Early morning office cleans before business hours, weekend residential deep cleans, and urgent move-in/move-out cleans scheduled at your convenience 7 days a week.",
    badge: "Daily Scheduling",
    distinction: "Before-hours, daytime & weekend slots",
  },
  {
    icon: MapPin,
    title: "Headquarters & Dispatch at Colombo 14",
    desc: "Centrally based at No. 38, Jethawana Road (near Kotahena). Our mobile crews deploy rapidly across Colombo 1–15, Dehiwala, Mount Lavinia, Rajagiriya, and Nugegoda.",
    badge: "Colombo 14 HQ",
    distinction: "Fast mobile dispatch from central Colombo base",
  },
  {
    icon: CheckCircle2,
    title: "Free 24-Hour Supervisor Re-Clean Guarantee",
    desc: "We stand behind every square foot. If any area included in your agreed cleaning scope does not meet your complete satisfaction, our supervisor inspects and re-cleans within 24 hours at zero charge.",
    badge: "Satisfaction Promise",
    distinction: "Prompt supervisor inspection & free re-clean",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-10 sm:py-16 md:py-24 bg-[#F8FAFC] border-y border-slate-200 scroll-mt-20" id="why-choose-us">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#0F2557] text-xs font-bold mb-3 border border-[#E2E8F0] shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
            <span>Why Work With Target</span>
          </div>
          <h2 className="fluid-h2 font-black text-[#0B1B3D] tracking-tight">
            Why Colombo Residents &amp; Businesses Choose Us
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Established in 1999: reliable permanent personnel, eco-safe botanical formulations, and 27+ years of proven facility excellence from our Colombo 14 headquarters.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {USPs.map((usp, idx) => {
            const Icon = usp.icon;
            return (
              <Reveal key={idx} delayMs={idx * 60} className="h-full">
                <div
                  className="p-5 sm:p-7 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs hover:border-[#0F2557]/40 card-hover-lift flex flex-col justify-between h-full group transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3.5 sm:mb-5">
                      {/* High-Contrast Feature Icon */}
                      <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-slate-100 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 group-hover:bg-[#0F2557] transition-all duration-300 border border-[#E2E8F0] shadow-xs shrink-0">
                        <Icon
                          size={28}
                          color="#0F2557"
                          strokeWidth={2.2}
                          className="w-6 h-6 sm:w-8 sm:h-8 group-hover:!text-white group-hover:!stroke-white transition-colors duration-300 shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-bold text-[#0F2557] bg-[#F8FAFC] px-2.5 sm:px-3 py-1 rounded-full border border-[#E2E8F0] group-hover:border-[#0F2557]/30 transition-colors">
                        {usp.badge}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-[#0B1B3D] mb-1.5 sm:mb-2 font-heading group-hover:text-[#0F2557] transition-colors">
                      {usp.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {usp.desc}
                    </p>
                  </div>

                  <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-[#0F2557]">
                    <span className="w-2 h-2 rounded-full bg-[#DC2626] group-hover:scale-125 transition-transform duration-300" />
                    <span className="text-[11px] sm:text-xs">{usp.distinction}</span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
