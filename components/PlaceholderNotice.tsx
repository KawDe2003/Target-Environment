"use client";

import React, { useState } from "react";
import { X, ChevronDown, ChevronUp } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

export default function PlaceholderNotice() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) return null;

  return (
    <div className="bg-amber-50 border-b border-amber-200 text-amber-950 text-xs py-1.5 px-4 transition-all">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-amber-500 text-white font-bold text-[10px] shrink-0">
            !
          </span>
          <p className="font-medium text-amber-900">
            <strong className="font-semibold">Development Preview Mode:</strong> Contact numbers and founder bio are configured via <code className="bg-amber-100 px-1 py-0.5 rounded text-amber-800">lib/config.ts</code>. (Hidden in production)
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-amber-800 hover:text-amber-950 underline font-semibold flex items-center gap-1 focus:outline-none"
            aria-expanded={isOpen}
          >
            {isOpen ? "Hide Checklist" : "View Needed Inputs"}
            {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={() => setIsDismissed(true)}
            className="text-amber-600 hover:text-amber-900 p-0.5 rounded hover:bg-amber-100"
            aria-label="Dismiss banner"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="max-w-7xl mx-auto mt-2 pt-2 border-t border-amber-200 text-xs text-amber-900 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
          <div className="bg-white/80 p-2 rounded border border-amber-200/60">
            <span className="font-semibold block text-slate-800">1. Contact Numbers</span>
            <code>{SITE_CONFIG.contact.phoneDisplay}</code>
            <span className="text-[11px] text-slate-500 block">WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}</span>
          </div>
          <div className="bg-white/80 p-2 rounded border border-amber-200/60">
            <span className="font-semibold block text-slate-800">2. Business Address</span>
            <code>{SITE_CONFIG.contact.address}</code>
            <span className="text-[11px] text-slate-500 block">Location: Kotahena, Colombo 13</span>
          </div>
          <div className="bg-white/80 p-2 rounded border border-amber-200/60">
            <span className="font-semibold block text-slate-800">3. Email &amp; Social Links</span>
            <code>{SITE_CONFIG.contact.email}</code>
            <span className="text-[11px] text-slate-500 block">Facebook &amp; Instagram page URLs</span>
          </div>
        </div>
      )}
    </div>
  );
}
