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
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] pb-[max(env(safe-area-inset-bottom),8px)] pt-2 px-3 select-none"
    >
      <div className="grid grid-cols-3 gap-2 max-w-lg mx-auto">
        {/* 1. Direct Call Hotline */}
        <a
          href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
          className="flex items-center justify-center gap-1.5 min-h-[48px] py-2.5 px-2 rounded-xl bg-[#0F2557] hover:bg-[#0B1B3D] text-white text-xs font-bold shadow-xs active:scale-95 transition-all text-center leading-tight truncate"
          title="Call Hotline: 011 436 1614"
        >
          <Phone className="w-4 h-4 shrink-0 text-[#FCA5A5]" />
          <span className="truncate">Call Hotline</span>
        </a>

        {/* 2. Direct WhatsApp Operations */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 min-h-[48px] py-2.5 px-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold shadow-xs active:scale-95 transition-all text-center leading-tight truncate"
          title="WhatsApp Operations: 077 763 8087"
        >
          <MessageSquare className="w-4 h-4 shrink-0 text-white" />
          <span className="truncate">WhatsApp</span>
        </a>

        {/* 3. Free Quote Form Anchor */}
        <Link
          href="/contact#quote"
          className="flex items-center justify-center gap-1 min-h-[48px] py-2.5 px-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold shadow-xs active:scale-95 transition-all text-center leading-tight truncate btn-shine"
          title="Free Quote"
        >
          <span className="truncate">Free Quote</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0 text-white" />
        </Link>
      </div>
    </aside>
  );
}
