import React from "react";
import {
  Leaf,
  ShieldCheck,
  DollarSign,
  Clock,
  MapPin,
  CheckCircle2,
} from "@/components/icons";

const USPs = [
  {
    icon: Leaf,
    title: "100% Eco-Friendly Formulations",
    desc: "We use botanical, non-toxic, and biodegradable agents that clean effectively without chlorine, caustic aerosols, or heavy fumes. Safe for children, asthma sufferers, and household pets.",
    badge: "Eco-Safe Detergents",
    distinction: "Plant-derived & non-toxic ingredients",
  },
  {
    icon: ShieldCheck,
    title: "Insured & Background-Checked Crew",
    desc: "Every cleaner on your premises is a permanent employee, vetted with clean police background checks, uniformed, and covered under company liability insurance.",
    badge: "Vetted Professionals",
    distinction: "Full background clearance & liability cover",
  },
  {
    icon: DollarSign,
    title: "Transparent Upfront LKR Pricing",
    desc: "No hidden charges, travel fees, or surprise surcharges upon completion. What you get quoted in Sri Lankan Rupees is what you pay after you inspect and approve.",
    badge: "Clear Quotes",
    distinction: "Fixed quotes in LKR before work starts",
  },
  {
    icon: Clock,
    title: "Flexible Shifts & Urgent Cleans",
    desc: "Early morning office cleans before 8:00 AM, weekend residential deep cleans, and responsive move-out turnarounds available throughout Colombo.",
    badge: "7 Days a Week",
    distinction: "Morning, evening & weekend scheduling",
  },
  {
    icon: MapPin,
    title: "Local Colombo Dispatch",
    desc: "Stationed in Kotahena (Colombo 13), our mobile teams arrive on schedule across Fort, Maradana, Kollupitiya, Cinnamon Gardens, Dehiwala, and surrounding suburbs.",
    badge: "Kotahena HQ",
    distinction: "Fast mobile dispatch across Colombo 1–15",
  },
  {
    icon: CheckCircle2,
    title: "24-Hour Satisfaction Guarantee",
    desc: "We stand behind our work. If any specified area does not meet your expectations, our supervisor returns to re-clean it within 24 hours at zero extra charge.",
    badge: "Re-Clean Promise",
    distinction: "Free 24-hour supervisor follow-up",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-[#EAF6F2]/50 border-y border-[#EAF6F2] scroll-mt-20" id="why-choose-us">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (No Eyebrow) */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="fluid-h2 font-extrabold text-[#1C2B2A] tracking-tight">
            Why Colombo Residents &amp; Businesses Choose Us
          </h2>
          <p className="mt-3 text-base text-[#1C2B2A]/80 leading-relaxed">
            Consistent cleaning standards, eco-conscious formulations, and reliable local service from Kotahena.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {USPs.map((usp, idx) => {
            const Icon = usp.icon;
            return (
              <div
                key={idx}
                className="p-7 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-[#0B5351]/40 card-hover-lift flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#EAF6F2] text-[#0B5351] flex items-center justify-center icon-bounce group-hover:bg-[#0B5351] group-hover:text-white transition-all duration-200">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-[#0B5351] bg-[#EAF6F2] px-2.5 py-0.5 rounded-full border border-[#0B5351]/15">
                      {usp.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#1C2B2A] mb-2 font-heading">
                    {usp.title}
                  </h3>

                  <p className="text-sm text-[#1C2B2A]/75 leading-relaxed">
                    {usp.desc}
                  </p>
                </div>

                {/* Unique Distinction Detail per Card (No repetitive Verified Standard tag) */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-[#0B5351]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3E8E5A]" />
                  <span>{usp.distinction}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
