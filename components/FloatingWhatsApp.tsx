"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { MessageSquare, Mail, Phone } from "@/components/icons";
import { getWhatsAppUrl, getEmailUrl, getTelUrl } from "@/lib/siteConfig";

export default function FloatingWhatsApp() {
  const [hovered, setHovered] = useState<"wa" | "email" | null>(null);
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onFocusIn = (e: FocusEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        setKeyboardOpen(true);
      }
    };
    const onFocusOut = () => setKeyboardOpen(false);
    window.addEventListener("focusin", onFocusIn);
    window.addEventListener("focusout", onFocusOut);
    return () => {
      window.removeEventListener("focusin", onFocusIn);
      window.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  const whatsappUrl = getWhatsAppUrl(
    "Hello Target Environmental Services! We would like a quick cleaning quote or enquiry."
  );
  const emailUrl = getEmailUrl();
  const hideMobileBar = pathname === "/contact" && keyboardOpen;

  return (
    <>
      {/* Desktop: Floating 1-click Email + WhatsApp */}
      <aside
        aria-label="Quick contact channels"
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2 pointer-events-auto"
      >
        {hovered && (
          <div className="bg-[#0B1B3D] text-white px-3 py-1.5 rounded-xl shadow-xl text-xs font-semibold whitespace-nowrap border border-slate-700">
            {hovered === "wa" ? "Quick Quote via WhatsApp" : "Quick Enquiry via Email"}
          </div>
        )}

        <a
          href={emailUrl}
          onMouseEnter={() => setHovered("email")}
          onMouseLeave={() => setHovered(null)}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-[#0F2557] hover:bg-[#0B1B3D] text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 active:scale-95"
          aria-label="Send quick enquiry via Email"
          title="Quick Email"
        >
          <Mail className="w-5 h-5 text-white" />
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setHovered("wa")}
          onMouseLeave={() => setHovered(null)}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 active:scale-95"
          aria-label="Chat with our team on WhatsApp"
          title="Quick WhatsApp"
        >
          <MessageSquare className="w-5 h-5 text-white fill-current" />
        </a>
      </aside>

      {/* Mobile (<768px): Sticky bottom action bar with WhatsApp + Call */}
      {!hideMobileBar && (
        <div
          aria-label="Quick mobile actions"
          className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 safe-area-bottom flex items-center gap-2 shadow-lg"
        >
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-h-[44px] rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold flex items-center justify-center gap-2 active:scale-98 transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-white" />
            <span>WhatsApp</span>
          </a>
          <a
            href={getTelUrl()}
            className="flex-1 min-h-[44px] rounded-lg bg-[#0F2557] hover:bg-[#0B1B3D] text-white text-sm font-bold flex items-center justify-center gap-2 active:scale-98 transition-colors"
          >
            <Phone className="w-4 h-4 text-white" />
            <span>Call</span>
          </a>
        </div>
      )}
    </>
  );
}
