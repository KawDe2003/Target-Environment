import React from "react";
import Link from "next/link";
import { MessageSquare, Calendar, Sparkles, HeartHandshake, ArrowRight } from "@/components/icons";

const STEPS = [
  {
    step: "01",
    title: "Request a Free Quote",
    desc: "Share your property size and cleaning needs via our online form or instant WhatsApp. We provide a tailored, fixed LKR estimate in minutes.",
    icon: MessageSquare,
  },
  {
    step: "02",
    title: "Confirm Your Schedule",
    desc: "Pick a date and convenient morning/afternoon time window. We confirm your dedicated vetted cleaning team and arrival window.",
    icon: Calendar,
  },
  {
    step: "03",
    title: "Eco-Friendly Deep Clean",
    desc: "Our uniformed team arrives on time with commercial HEPA vacuums and non-toxic bio-detergents, executing our 50-point checklist.",
    icon: Sparkles,
  },
  {
    step: "04",
    title: "Inspect & Delight",
    desc: "Walk through with our supervisor. Pay only when 100% delighted, backed by our 24-hour free re-clean guarantee.",
    icon: HeartHandshake,
  },
];

export default function ProcessSteps() {
  return (
    <section className="py-16 md:py-24 bg-white" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-100 text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-3">
            <span>Simple 4-Step Process</span>
          </div>
          <h2 className="fluid-h2 font-extrabold text-[#0F172A] tracking-tight">
            How Target Environment Services Works
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            From initial WhatsApp chat to a spotless, fresh-smelling home or office in four straightforward steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {STEPS.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="relative flex flex-col p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-teal-300 transition-all duration-300 hover:bg-white hover:shadow-lg group"
              >
                {/* Step Number Stamp */}
                <div className="flex items-center justify-between mb-5">
                  <span className="text-3xl font-black font-heading text-slate-300 group-hover:text-[#0D9488] transition-colors">
                    {s.step}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-teal-100/70 text-[#0D9488] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="text-lg font-bold text-[#0F172A] mb-2 font-heading">
                  {s.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/pricing"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-slate-900 bg-[#F59E0B] hover:bg-[#D97706] shadow-sm hover:shadow transition-all"
          >
            <span>Book Your Clean Today</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
