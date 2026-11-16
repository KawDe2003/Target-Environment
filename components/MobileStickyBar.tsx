import React from "react";
import Link from "next/link";
import { Phone, MessageSquare, ArrowRight } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

export default function MobileStickyBar() {
  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const whatsappUrl = hasWa
    ? `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
        "Hello Target Environmental Services! I would like to get a cleaning quote."
      )}`
    : "/contact";

  const hasPhone = Boolean(SITE_CONFIG.contact.phoneRaw && SITE_CONFIG.contact.phoneRaw.length > 5);

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E2E8F0] px-3 py-2 shadow-2xl flex items-center justify-between gap-2 pb-[calc(env(safe-area-inset-bottom)+8px)]">
      {/* Direct Call Button */}
      {hasPhone ? (
        <a
          href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
          className="flex-1 min-h-[46px] flex items-center justify-center gap-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0B1B3D] text-xs font-bold transition-colors py-2 px-2"
          aria-label="Call Target Environmental Services Hotline"
        >
          <Phone className="w-4 h-4 text-[#DC2626]" />
          <span>Call Hotline</span>
        </a>
      ) : (
        <div
          className="flex-1 min-h-[46px] flex items-center justify-center gap-1.5 rounded-xl bg-slate-100 text-slate-400 text-xs font-medium py-2 px-2 cursor-default"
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
          className="flex-1 min-h-[46px] flex items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold transition-colors py-2 px-2 shadow-xs"
          aria-label="Chat on WhatsApp"
        >
          <MessageSquare className="w-4 h-4 text-white" />
          <span>WhatsApp</span>
        </a>
      ) : (
        <Link
          href="/contact"
          className="flex-1 min-h-[46px] flex items-center justify-center gap-1.5 rounded-xl bg-[#F8FAFC] hover:bg-[#E2EAF8] text-[#0F2557] text-xs font-bold transition-colors py-2 px-2"
          aria-label="Contact us online"
        >
          <MessageSquare className="w-4 h-4 text-[#0F2557]" />
          <span>Inquire</span>
        </Link>
      )}

      {/* Primary Conversion Button: Target Red Accent #DC2626 */}
      <Link
        href="/contact"
        className="flex-[1.4] min-h-[46px] flex items-center justify-center gap-1 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-black shadow-sm py-2 px-2 text-center btn-pressable"
      >
        <span>Get Quote</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}
