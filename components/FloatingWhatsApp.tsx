"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MessageSquare } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

export default function FloatingWhatsApp() {
  const [isHovered, setIsHovered] = useState(false);

  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const whatsappUrl = hasWa
    ? `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
        "Hello Target Environmental Services! I would like to inquire about cleaning services in Colombo."
      )}`
    : "/contact";

  return (
    // Strictly hidden on mobile (<768px); on desktop positioned with safe bottom/right margins
    <aside
      aria-label="WhatsApp quick chat"
      className="hidden md:flex fixed bottom-6 right-6 md:bottom-7 md:right-7 z-40 items-center pointer-events-auto"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Subtle hover tooltip only (no auto-popup blocking the page) */}
      {isHovered && (
        <div className="mr-2.5 bg-[#0B1B3D] text-white px-3 py-1.5 rounded-xl shadow-xl text-xs font-semibold whitespace-nowrap animate-fade-in border border-slate-700">
          Chat with Operations on WhatsApp
        </div>
      )}

      {/* Floating Action Button */}
      {hasWa ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            if (typeof window !== "undefined") {
              e.preventDefault();
              window.open(whatsappUrl, "_blank", "noopener,noreferrer");
            }
          }}
          className="relative flex items-center justify-center w-12 h-12 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white shadow-lg hover:shadow-2xl transition-all duration-200 transform hover:scale-105 active:scale-95 group"
          aria-label="Chat with cleaning team on WhatsApp"
        >
          <MessageSquare className="w-6 h-6 text-white fill-current transition-transform duration-200 group-hover:scale-110" />
          <span className="sr-only">WhatsApp Chat</span>
        </a>
      ) : (
        <Link
          href="/contact"
          className="relative flex items-center justify-center w-12 h-12 rounded-full bg-[#0F2557] hover:bg-[#0B1B3D] text-white shadow-lg hover:shadow-2xl transition-all duration-200 transform hover:scale-105 active:scale-95 group"
          aria-label="Contact cleaning team online"
        >
          <MessageSquare className="w-6 h-6 text-white fill-current transition-transform duration-200 group-hover:scale-110" />
          <span className="sr-only">Contact Us</span>
        </Link>
      )}
    </aside>
  );
}
