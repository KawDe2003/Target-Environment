"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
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

  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const whatsappUrl = hasWa
    ? `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
        "Hello Target Environment Services! I would like to inquire about a cleaning quote for my property in Colombo."
      )}`
    : "/contact";

  return (
    <aside
      aria-label="Contact quick prompt"
      className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end"
    >
      {/* Speech Bubble Popup */}
      {showTooltip && (
        <div className="mb-2 bg-white text-[#1C2B2A] p-3 rounded-2xl shadow-xl border border-slate-100 max-w-xs animate-in fade-in slide-in-from-bottom-2 duration-300 relative text-xs">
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
            <span className="w-2 h-2 rounded-full bg-[#3E8E5A] animate-ping" />
            <span className="font-bold text-[#0B5351]">Need a quick cleaning quote?</span>
          </div>
          <p className="text-slate-600 pr-3">
            Reach out to our Colombo operations team for fast scheduling &amp; rates!
          </p>
        </div>
      )}

      {/* Floating Action Button */}
      {hasWa ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setHasInteracted(true)}
          className="group flex items-center gap-2 p-3.5 rounded-full bg-[#0B5351] hover:bg-[#083E3D] text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
          aria-label="Chat with cleaning team on WhatsApp"
        >
          <MessageSquare className="w-6 h-6 text-[#3E8E5A]" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out text-xs font-bold pr-1">
            WhatsApp Us
          </span>
        </a>
      ) : (
        <Link
          href="/contact"
          onClick={() => setHasInteracted(true)}
          className="group flex items-center gap-2 p-3.5 rounded-full bg-[#0B5351] hover:bg-[#083E3D] text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
          aria-label="Contact cleaning team online"
        >
          <MessageSquare className="w-6 h-6 text-[#3E8E5A]" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out text-xs font-bold pr-1">
            Get in Touch
          </span>
        </Link>
      )}
    </aside>
  );
}
