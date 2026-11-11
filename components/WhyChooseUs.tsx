import React from "react";
import {
  Leaf,
  ShieldCheck,
  DollarSign,
  Clock,
  MapPin,
  CheckCircle2,
  Sparkles,
} from "@/components/icons";

const USPs = [
  {
    icon: Leaf,
    title: "100% Eco-Friendly Formulations",
    desc: "We use botanical, non-toxic, and biodegradable agents that eliminate bacteria without harmful chlorine, petrochemicals, or acrid fumes. Safe for children, asthma sufferers, and pets.",
    badge: "Eco-Safe Certified",
  },
  {
    icon: ShieldCheck,
    title: "Insured & Background-Checked Crew",
    desc: "Every cleaner on your premises is a permanent employee, rigorously vetted with clean police background checks, uniformed, and covered under full liability insurance.",
    badge: "Zero Risk",
  },
  {
    icon: DollarSign,
    title: "Transparent Upfront LKR Pricing",
    desc: "No hidden charges, travel penalties, or surprise fees upon completion. What you get quoted in Sri Lankan Rupees is exactly what you pay once you inspect and approve.",
    badge: "No Hidden Costs",
  },
  {
    icon: Clock,
    title: "Flexible Shifts & Emergency Cleans",
    desc: "Early morning office cleans before 8:00 AM, weekend residential deep cleans, and urgent same-day move-out turnarounds available throughout Colombo.",
    badge: "7 Days a Week",
  },
  {
    icon: MapPin,
    title: "Hyper-Local Colombo Dispatch",
    desc: "Stationed in Kotahena (Colombo 13), our mobile teams arrive on schedule across Fort, Maradana, Kollupitiya, Cinnamon Gardens, Dehiwala, and surrounding suburbs without traffic excuses.",
    badge: "On-Time Arrival",
  },
  {
    icon: CheckCircle2,
    title: "24-Hour Satisfaction Guarantee",
    desc: "We stand firmly behind our workmanship. If any specified area does not meet your expectations, our supervisor returns to re-clean it within 24 hours completely free.",
    badge: "100% Guaranteed",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-slate-50 border-y border-slate-200/70" id="why-choose-us">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#22C55E]" />
            <span>The Target Difference</span>
          </div>
          <h2 className="fluid-h2 font-extrabold text-[#0F172A] tracking-tight">
            Why Colombo Residents &amp; Businesses Trust Us
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            We combine world-class hospitality cleaning standards with eco-conscious formulations and uncompromising reliability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {USPs.map((usp, idx) => {
            const Icon = usp.icon;
            return (
              <div
                key={idx}
                className="p-7 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-teal-300 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-teal-50 text-[#0D9488] flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-100">
                      {usp.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0F172A] mb-2 font-heading">
                    {usp.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {usp.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-[#0D9488]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                  <span>Verified Standard</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
