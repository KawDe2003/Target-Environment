import React from "react";
import Link from "next/link";
import { Phone, MessageSquare, ArrowRight, ShieldCheck, Sparkles } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

export default function CTASection() {
  const cleanWaNumber = SITE_CONFIG.contact.whatsappNumber.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
    "Hello Target Environment Services! I would like to book a cleaning service in Colombo."
  )}`;

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white py-16 md:py-20">
      {/* Decorative ambient background */}
      <div className="absolute inset-0 bg-[radial-gradient(#22c55e_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-wider mb-4">
          <Sparkles className="w-3.5 h-3.5 text-[#22C55E]" />
          <span>Experience The Difference</span>
        </div>

        <h2 className="fluid-h2 font-extrabold text-white tracking-tight max-w-3xl mx-auto">
          Ready for a Spotless, Eco-Clean Home or Office in Colombo?
        </h2>

        <p className="mt-4 text-base sm:text-lg text-teal-50 max-w-2xl mx-auto leading-relaxed">
          Book your trusted cleaning team today. Upfront pricing in LKR, background-checked cleaners, and guaranteed satisfaction.
        </p>

        {/* 3 Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          {/* Amber Primary Button */}
          <Link
            href="/pricing"
            className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 rounded-xl font-extrabold text-base text-slate-900 bg-[#F59E0B] hover:bg-[#D97706] shadow-xl shadow-amber-950/20 hover:shadow-2xl transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            <span>Get a Free Instant Quote</span>
            <ArrowRight className="w-5 h-5" />
          </Link>

          {/* WhatsApp Secondary Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-xl font-bold text-base text-white bg-emerald-600 hover:bg-emerald-700 shadow-md transition-all flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-5 h-5 text-white" />
            <span>Chat on WhatsApp</span>
          </a>

          {/* Phone Tertiary Button */}
          <a
            href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
            className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl font-semibold text-sm text-teal-100 hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4 text-[#F59E0B]" />
            <span>{SITE_CONFIG.contact.phoneDisplay}</span>
          </a>
        </div>

        {/* Guarantee strip */}
        <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-center gap-6 text-xs text-teal-100">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#22C55E]" />
            <span>Insured &amp; Police Background-Checked</span>
          </span>
          <span className="text-white/30">•</span>
          <span>100% Biodegradable Cleaning Products</span>
          <span className="text-white/30">•</span>
          <span>Free 24-Hour Re-Clean Guarantee</span>
        </div>
      </div>
    </section>
  );
}
