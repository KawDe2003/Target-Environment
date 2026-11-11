"use client";

import React, { useState, useEffect } from "react";
import { MessageSquare, X } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasInteracted) {
        setShowTooltip(true);
      }
    }, 4000);
    return () => clearTimeout(timer);
  }, [hasInteracted]);

  const cleanWaNumber = SITE_CONFIG.contact.whatsappNumber.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
    "Hello Target Environment Services! I would like to inquire about a cleaning quote for my property in Colombo."
  )}`;

  return (
    <aside
      aria-label="WhatsApp quick chat"
      className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end"
    >
      {/* Speech Bubble Popup */}
      {showTooltip && (
        <div className="mb-2 bg-white text-slate-800 p-3 rounded-2xl shadow-xl border border-slate-100 max-w-xs animate-in fade-in slide-in-from-bottom-2 duration-300 relative text-xs">
          <button
            onClick={() => {
              setShowTooltip(false);
              setHasInteracted(true);
            }}
            className="absolute top-1.5 right-1.5 text-slate-400 hover:text-slate-600 p-1 rounded-full"
            aria-label="Dismiss chat prompt"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-ping" />
            <span className="font-bold text-[#0D9488]">Need an instant quote?</span>
          </div>
          <p className="text-slate-600 pr-3">
            Chat with our Colombo cleaning team directly on WhatsApp for rates &amp; availability!
          </p>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => setHasInteracted(true)}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#22C55E] text-white shadow-lg hover:shadow-2xl hover:bg-emerald-600 transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-emerald-300"
        aria-label="Chat on WhatsApp with Target Environment Services"
      >
        <span className="sr-only">Chat on WhatsApp</span>
        <MessageSquare className="w-7 h-7 fill-white/20 stroke-white" />

        {/* Pulse Ring Indicator */}
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-white" />
        </span>
      </a>
    </aside>
  );
}
