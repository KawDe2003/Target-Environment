"use client";

import React from "react";
import Link from "next/link";
import { Phone, MessageSquare, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

export default function MobileStickyBar() {
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
    "Hello Target Environmental Services! I would like to inquire about cleaning services in Colombo."
  )}`;

  return (
    <aside
      aria-label="Mobile Quick Conversion Bar"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-2px_12px_rgba(15,37,87,0.06)] pb-[max(env(safe-area-inset-bottom),8px)] pt-2 px-3 select-none"
    >
      <div className="grid grid-cols-3 gap-2 max-w-lg mx-auto">
        {/* 1. Direct Call Hotline (Subtle Tonal Utility) */}
        <a
          href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
          className="flex items-center justify-center gap-1.5 min-h-[44px] py-2 px-2 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-[#0B1B3D] text-xs font-semibold active:scale-98 transition-colors text-center leading-tight truncate"
          title="Call Hotline: 011 436 1614"
        >
          <Phone className="w-3.5 h-3.5 shrink-0 text-[#0F2557]" />
          <span className="truncate">Call Us</span>
        </a>

        {/* 2. Direct WhatsApp Operations (Subtle Tonal Utility) */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 min-h-[44px] py-2 px-2 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-[#0B1B3D] text-xs font-semibold active:scale-98 transition-colors text-center leading-tight truncate"
          title="WhatsApp Operations: 077 763 8087"
        >
          <MessageSquare className="w-3.5 h-3.5 shrink-0 text-[#16A34A]" />
          <span className="truncate">WhatsApp</span>
        </a>

        {/* 3. Single Primary CTA: Get Quote */}
        <Link
          href="/contact#quote"
          className="flex items-center justify-center gap-1 min-h-[44px] py-2 px-2 rounded-lg bg-[#0F2557] hover:bg-[#0B1B3D] text-white text-xs font-bold shadow-xs active:scale-98 transition-colors text-center leading-tight truncate"
          title="Free Quote"
        >
          <span className="truncate">Free Quote</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0 text-white" />
        </Link>
      </div>
    </aside>
  );
}
