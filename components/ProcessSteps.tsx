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
    <section className="py-16 md:py-24 bg-white" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (No Eyebrow) */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="fluid-h2 font-extrabold text-[#1C2B2A] tracking-tight">
            How Target Environment Services Works
          </h2>
          <p className="mt-3 text-base text-[#1C2B2A]/80 leading-relaxed">
            From initial consultation to a clean, fresh-smelling home or office in four straightforward steps.
          </p>
        </div>

        {/* 01-04 Process Steps Kept As Earned Sequence */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {STEPS.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="relative flex flex-col p-6 rounded-2xl bg-[#EAF6F2]/30 border border-slate-200 hover:border-[#0B5351]/40 transition-all duration-200 hover:bg-white hover:shadow-md group"
              >
                {/* Step Number Stamp */}
                <div className="flex items-center justify-between mb-5">
                  <span className="text-3xl font-black font-heading text-slate-300 group-hover:text-[#0B5351] transition-colors">
                    {s.step}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#EAF6F2] text-[#0B5351] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="text-lg font-bold text-[#1C2B2A] mb-2 font-heading">
                  {s.title}
                </h3>

                <p className="text-sm text-[#1C2B2A]/75 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/pricing"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-[#1C2B2A] bg-[#F2A341] hover:bg-[#D98C2E] shadow-sm hover:shadow transition-all"
          >
            <span>Book Your Clean Today</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
