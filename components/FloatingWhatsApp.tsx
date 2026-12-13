"use client";

import React, { useState } from "react";
import { MessageSquare, Mail } from "@/components/icons";
import { getWhatsAppUrl, getEmailUrl } from "@/lib/config";

export default function FloatingWhatsApp() {
  const [hovered, setHovered] = useState<"wa" | "email" | null>(null);

  const whatsappUrl = getWhatsAppUrl(
    "Hello Target Environmental Services! We would like a quick cleaning quote or enquiry."
  );
  const emailUrl = getEmailUrl();

  return (
    <aside
      aria-label="Quick contact channels"
      className="flex fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 items-center gap-2 pointer-events-auto"
    >
      {hovered && (
        <div className="hidden md:block bg-[#0B1B3D] text-white px-3 py-1.5 rounded-xl shadow-xl text-xs font-semibold whitespace-nowrap border border-slate-700">
          {hovered === "wa" ? "Quick Quote via WhatsApp" : "Quick Enquiry via Email"}
        </div>
      )}

      {/* 1-Click Email Button */}
      <a
        href={emailUrl}
        onMouseEnter={() => setHovered("email")}
        onMouseLeave={() => setHovered(null)}
        className="flex items-center justify-center w-11 h-11 md:w-12 md:h-12 rounded-full bg-[#0F2557] hover:bg-[#0B1B3D] text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 active:scale-95"
        aria-label="Send quick enquiry via Email"
        title="Quick Email"
      >
        <Mail className="w-5 h-5 text-white" />
      </a>

      {/* 1-Click WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered("wa")}
        onMouseLeave={() => setHovered(null)}
        className="flex items-center justify-center w-11 h-11 md:w-12 md:h-12 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 active:scale-95"
        aria-label="Chat with our team on WhatsApp"
        title="Quick WhatsApp"
      >
        <MessageSquare className="w-5 h-5 text-white fill-current" />
      </a>
    </aside>
  );
}
