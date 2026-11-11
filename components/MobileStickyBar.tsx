import React from "react";
import Link from "next/link";
import { Phone, MessageSquare, ArrowRight } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

export default function MobileStickyBar() {
  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const whatsappUrl = hasWa
    ? `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
        "Hello Target Environment Services! I would like to get a cleaning quote."
      )}`
    : "/contact";

  const hasPhone = Boolean(SITE_CONFIG.contact.phoneRaw && SITE_CONFIG.contact.phoneRaw.length > 5);

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 shadow-2xl flex items-center justify-between gap-2 safe-area-bottom">
      {/* Direct Call Button (Prompt Item 7: disabled state if phone not yet provided) */}
      {hasPhone ? (
        <a
          href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
          className="flex-1 min-h-[44px] flex items-center justify-center gap-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#1C2B2A] text-xs font-bold transition-colors py-2 px-2"
          aria-label="Call Target Environment Services"
        >
          <Phone className="w-4 h-4 text-[#F2A341]" />
          <span>Call</span>
        </a>
      ) : (
        <div
          className="flex-1 min-h-[44px] flex items-center justify-center gap-1.5 rounded-xl bg-slate-100 text-slate-400 text-xs font-medium py-2 px-2 cursor-default"
          title="Contact number not yet added"
        >
          <Phone className="w-4 h-4 text-slate-400" />
          <span>Call</span>
        </div>
      )}

      {/* WhatsApp Button */}
      {hasWa ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-h-[44px] flex items-center justify-center gap-1.5 rounded-xl bg-[#0B5351] hover:bg-[#083E3D] text-white text-xs font-bold transition-colors py-2 px-2"
          aria-label="Chat on WhatsApp"
        >
          <MessageSquare className="w-4 h-4 text-[#3E8E5A]" />
          <span>WhatsApp</span>
        </a>
      ) : (
        <Link
          href="/#contact"
          className="flex-1 min-h-[44px] flex items-center justify-center gap-1.5 rounded-xl bg-[#EAF6F2] hover:bg-[#d5ebe3] text-[#0B5351] text-xs font-bold transition-colors py-2 px-2"
          aria-label="Contact us online"
        >
          <MessageSquare className="w-4 h-4 text-[#0B5351]" />
          <span>Inquire</span>
        </Link>
      )}

      {/* Primary Conversion Button: Sun-Gold Accent #F2A341 */}
      <Link
        href="/#pricing"
        className="flex-[1.4] min-h-[44px] flex items-center justify-center gap-1 rounded-xl bg-[#F2A341] hover:bg-[#D98C2E] text-[#1C2B2A] text-xs font-extrabold shadow-sm py-2 px-2 text-center"
      >
        <span>Get Free Quote</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}
