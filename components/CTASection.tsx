import React from "react";
import Link from "next/link";
import { Phone, MessageSquare, ArrowRight, ShieldCheck, CheckCircle } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

export default function CTASection() {
  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const whatsappUrl = hasWa
    ? `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
        "Hello Target Environment Services! I would like to book a cleaning service in Colombo."
      )}`
    : "/contact";

  const hasPhone = Boolean(SITE_CONFIG.contact.phoneRaw && SITE_CONFIG.contact.phoneRaw.length > 5);

  return (
    <section className="relative overflow-hidden bg-[#0B5351] text-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Section Header (No Eyebrow) */}
        <h2 className="fluid-h2 font-extrabold text-white tracking-tight max-w-3xl mx-auto">
          Ready for a Spotless, Eco-Clean Home or Office in Colombo?
        </h2>

        <p className="mt-4 text-base sm:text-lg text-[#EAF6F2]/90 max-w-2xl mx-auto leading-relaxed">
          Book your trusted cleaning team today. Upfront pricing in LKR, background-checked cleaners, and guaranteed satisfaction.
        </p>

        {/* Action Buttons - Sun-gold #F2A341 only on primary action */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          {/* Primary CTA */}
          <Link
            href="#contact"
            className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 rounded-xl font-extrabold text-base text-[#1C2B2A] bg-[#F2A341] hover:bg-[#D98C2E] shadow-xl shadow-[#F2A341]/20 hover:shadow-2xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-98 btn-pressable group flex items-center justify-center gap-2"
          >
            <span>Get a Free Instant Quote</span>
            <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>

          {/* WhatsApp Secondary Button */}
          {hasWa ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-xl font-bold text-base text-white bg-[#3E8E5A] hover:bg-[#34784C] shadow-md transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-5 h-5 text-white" />
              <span>Chat on WhatsApp</span>
            </a>
          ) : (
            <Link
              href="#contact"
              className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-xl font-bold text-base text-white bg-white/10 hover:bg-white/20 border border-white/20 shadow-md transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-5 h-5 text-white" />
              <span>Contact Our Team</span>
            </Link>
          )}

          {/* Phone Button */}
          {hasPhone ? (
            <a
              href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
              className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl font-semibold text-sm text-[#EAF6F2] hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#F2A341]" />
              <span>{SITE_CONFIG.contact.phoneDisplay}</span>
            </a>
          ) : (
            <div
              className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl font-semibold text-sm text-[#EAF6F2]/70 bg-white/5 border border-white/10 flex items-center justify-center gap-2 cursor-default"
              title="Contact number not yet added"
            >
              <Phone className="w-4 h-4 text-[#EAF6F2]/40" />
              <span>{SITE_CONFIG.contact.phoneDisplay}</span>
            </div>
          )}
        </div>

        {/* Guarantee Strip (Prompt Item 15: Separate list items without middle dots) */}
        <div className="mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-[#EAF6F2]/90">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#3E8E5A]" />
            <span>Insured &amp; Police Background-Checked</span>
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-[#3E8E5A]" />
            <span>100% Biodegradable Cleaning Products</span>
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-[#3E8E5A]" />
            <span>Free 24-Hour Re-Clean Guarantee</span>
          </span>
        </div>
      </div>
    </section>
  );
}
