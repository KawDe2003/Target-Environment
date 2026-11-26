import React from "react";
import Link from "next/link";
import { Phone, MessageSquare, ArrowRight, ShieldCheck, CheckCircle } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

export default function CTASection() {
  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const whatsappUrl = hasWa
    ? `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
        "Hello Target Environmental Services! I would like to book a cleaning service in Colombo."
      )}`
    : "/contact";

  const hasPhone = Boolean(SITE_CONFIG.contact.phoneRaw && SITE_CONFIG.contact.phoneRaw.length > 5);

  return (
    <section className="relative overflow-hidden bg-[#0B1B3D] text-white py-10 sm:py-16 md:py-20 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Section Header */}
        <h2 className="fluid-h2 font-black !text-white tracking-tight max-w-3xl mx-auto">
          Ready for a Spotless, Eco-Clean Home or Office in Colombo?
        </h2>

        <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed font-normal">
          Book your trusted cleaning team today. Transparent tailored quotations, background-checked cleaners, and guaranteed satisfaction across Greater Colombo from our Grandpass HQ.
        </p>

        {/* Action Buttons in Red Brand CTA */}
        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          {/* Primary CTA in Target Red */}
          <Link
            href="/contact"
            className="w-full sm:w-auto min-h-[46px] sm:min-h-[50px] px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-bold text-sm sm:text-base text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-lg shadow-[#DC2626]/30 hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-95 btn-pressable btn-shine group flex items-center justify-center gap-2"
          >
            <span>Get a Free Instant Quote</span>
            <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>

          {/* WhatsApp Secondary Button */}
          {hasWa ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[46px] sm:min-h-[50px] px-5 sm:px-7 py-3 sm:py-3.5 rounded-xl font-bold text-sm sm:text-base text-white bg-[#16A34A] hover:bg-[#15803D] shadow-md transition-all duration-200 hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-5 h-5 text-white" />
              <span>Chat on WhatsApp</span>
            </a>
          ) : (
            <Link
              href="/contact"
              className="w-full sm:w-auto min-h-[50px] px-7 py-3.5 rounded-xl font-bold text-base text-white bg-white/10 hover:bg-white/20 border border-white/20 shadow-md transition-all duration-200 active:scale-95 flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-5 h-5 text-white" />
              <span>Contact Our Team</span>
            </Link>
          )}

          {/* Phone Buttons */}
          <div className="flex items-center gap-2">
            <a
              href="tel:+94114361614"
              className="min-h-[46px] sm:min-h-[50px] px-4 py-3 sm:py-3.5 rounded-xl font-bold text-xs sm:text-sm text-white hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-200 active:scale-95 flex items-center justify-center gap-1.5"
              title="Call Hotline: 011 436 1614"
            >
              <Phone className="w-4 h-4 text-white" />
              <span>011 436 1614</span>
            </a>
            <a
              href="tel:+94114361615"
              className="min-h-[46px] sm:min-h-[50px] px-4 py-3 sm:py-3.5 rounded-xl font-bold text-xs sm:text-sm text-white hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-200 active:scale-95 flex items-center justify-center gap-1.5"
              title="Call Line 2: 011 436 1615"
            >
              <Phone className="w-4 h-4 text-white" />
              <span>011 436 1615</span>
            </a>
          </div>
        </div>

        {/* Guarantee Strip with High Contrast */}
        <div className="mt-10 pt-6 border-t border-slate-700/80 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-slate-200 font-semibold">
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#16A34A]" />
            <span>Insured &amp; Police Background-Checked</span>
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-[#16A34A]" />
            <span>100% Biodegradable Cleaning Products</span>
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-[#16A34A]" />
            <span>Free 24-Hour Re-Clean Guarantee</span>
          </span>
        </div>
      </div>
    </section>
  );
}
