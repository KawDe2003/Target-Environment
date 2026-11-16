import React from "react";
import Link from "next/link";
import { MessageSquare, Calendar, Sparkles, HeartHandshake, ArrowRight } from "@/components/icons";

const STEPS = [
  {
    step: "01",
    title: "Request a Free Quote",
    desc: "Share your property size and cleaning needs via our online form or direct inquiry. We provide a tailored, fixed LKR estimate.",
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
    <section className="py-16 md:py-24 bg-white scroll-mt-20 border-b border-slate-200" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0F4FA] text-[#1B3B8B] text-xs font-bold mb-3 border border-[#1B3B8B]/15">
            <span className="w-2 h-2 rounded-full bg-[#D9252A]" />
            <span>Simple &amp; Transparent</span>
          </div>
          <h2 className="fluid-h2 font-black text-[#0F1E36] tracking-tight">
            How Target Environmental Services Works
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            From initial consultation to a clean, fresh-smelling home or office in four straightforward steps.
          </p>
        </div>

        {/* 01-04 Process Steps with Large Icons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 relative">
          {STEPS.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="relative flex flex-col p-7 rounded-3xl bg-[#F0F4FA]/50 border border-slate-200/90 hover:border-[#1B3B8B]/40 transition-all duration-200 hover:bg-white hover:shadow-md group"
              >
                {/* Step Number Stamp & Large Icon */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-3xl font-black font-heading text-slate-300 group-hover:text-[#D9252A] transition-colors">
                    {s.step}
                  </span>
                  <div className="w-16 h-16 rounded-2xl bg-white text-[#1B3B8B] flex items-center justify-center border border-slate-200 shadow-2xs group-hover:bg-[#1B3B8B] group-hover:text-white transition-all duration-200 icon-bounce">
                    <Icon className="w-8 h-8" />
                  </div>
                </div>

                <h3 className="text-lg font-bold text-[#0F1E36] mb-2 font-heading group-hover:text-[#1B3B8B] transition-colors">
                  {s.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/#pricing"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm text-white bg-[#D9252A] hover:bg-[#B91C1C] shadow-md hover:shadow-lg transition-all btn-pressable"
          >
            <span>Calculate Cleaning Cost</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
