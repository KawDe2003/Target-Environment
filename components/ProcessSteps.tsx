"use client";

import React from "react";
import Link from "next/link";
import { MessageSquare, Calendar, Sparkles, HeartHandshake, ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";

const STEPS = [
  {
    step: "01",
    title: "Request a Free Quote",
    desc: "Share your property size and cleaning needs via our online form or direct inquiry. We provide a tailored, itemized quotation.",
    icon: MessageSquare,
  },
  {
    step: "02",
    title: "Confirm Your Schedule",
    desc: "Pick a date and convenient morning or afternoon time window. We confirm your dedicated vetted cleaning team.",
    icon: Calendar,
  },
  {
    step: "03",
    title: "Eco-Friendly Deep Clean",
    desc: "Our uniformed team arrives on time with commercial HEPA vacuums and non-toxic bio-detergents, executing our detailed checklist.",
    icon: Sparkles,
  },
  {
    step: "04",
    title: "Inspect & Approve",
    desc: "Walk through with our supervisor. Pay only after inspection, backed by our 24-hour free re-clean guarantee.",
    icon: HeartHandshake,
  },
];

export default function ProcessSteps() {
  return (
    <section className="py-10 sm:py-16 md:py-24 bg-white scroll-mt-20 border-b border-slate-200" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8FAFC] text-[#0F2557] text-xs font-bold mb-3 border border-[#E2E8F0]">
            <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
            <span>Simple &amp; Transparent</span>
          </div>
          <h2 className="fluid-h2 font-black text-[#0B1B3D] tracking-tight">
            How Target Environmental Services Works
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            From initial consultation to a clean, fresh-smelling home or office in four straightforward steps.
          </p>
        </div>

        {/* 01-04 Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-7 relative">
          {STEPS.map((s, idx) => {
            const StepIcon = s.icon;
            return (
              <Reveal key={idx} delayMs={idx * 75} className="h-full">
                <div
                  className="relative flex flex-col justify-between h-full p-5 sm:p-7 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#0F2557]/40 card-hover-lift transition-all duration-300 hover:bg-white hover:shadow-lg group"
                >
                  <div>
                    {/* Step Number Stamp & High-Contrast Icon */}
                    <div className="flex items-center justify-between mb-4 sm:mb-6">
                      <span className="text-2xl sm:text-3xl font-black font-heading text-[#0F2557]/30 group-hover:text-[#DC2626] group-hover:scale-110 transition-all duration-300 inline-block">
                        {s.step}
                      </span>
                      <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-slate-100 flex items-center justify-center border border-[#E2E8F0] shadow-2xs group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-[#0F2557] transition-all duration-300 shrink-0">
                        <StepIcon
                          size={28}
                          color="#0F2557"
                          strokeWidth={2.2}
                          className="w-6 h-6 sm:w-8 sm:h-8 group-hover:!text-white group-hover:!stroke-white transition-colors duration-300 shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-[#0B1B3D] mb-1.5 sm:mb-2 font-heading group-hover:text-[#0F2557] transition-colors">
                      {s.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-8 sm:mt-12 text-center">
          <Link
            href="/pricing"
            prefetch={true}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-md hover:shadow-lg transition-all btn-pressable btn-shine active:scale-95 group"
          >
            <span>Configure Scope &amp; Quote</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
