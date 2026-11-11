import React from "react";
import Link from "next/link";
import { Phone, MessageSquare, ArrowRight } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

export default function MobileStickyBar() {
  const cleanWaNumber = SITE_CONFIG.contact.whatsappNumber.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
    "Hello Target Environment Services! I would like to get a cleaning quote."
  )}`;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 shadow-2xl flex items-center justify-between gap-2 safe-area-bottom">
      {/* Direct Call Button */}
      <a
        href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
        className="flex-1 min-h-[44px] flex items-center justify-center gap-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors py-2 px-2"
        aria-label="Call Target Environment Services"
      >
        <Phone className="w-4 h-4 text-[#F59E0B]" />
        <span>Call</span>
      </a>

      {/* WhatsApp Chat Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 min-h-[44px] flex items-center justify-center gap-1.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold transition-colors py-2 px-2"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare className="w-4 h-4 text-[#22C55E]" />
        <span>WhatsApp</span>
      </a>

      {/* Get Free Quote Button */}
      <Link
        href="/pricing"
        className="flex-[1.4] min-h-[44px] flex items-center justify-center gap-1 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-slate-900 text-xs font-extrabold shadow-sm py-2 px-2 text-center"
      >
        <span>Get Free Quote</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}
