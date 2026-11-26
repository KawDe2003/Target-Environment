"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, RotateCcw, Home, Phone, MessageSquare } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log unexpected client exceptions for telemetry
    console.error("[Target Environmental Services] Uncaught client error:", error);
  }, [error]);

  const cleanWa = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");

  return (
    <main className="min-h-[75vh] flex items-center justify-center bg-slate-50 px-4 py-16">
      <div className="max-w-md w-full text-center bg-white p-7 sm:p-10 rounded-3xl shadow-xl border border-slate-200">
        <div className="w-16 h-16 rounded-2xl bg-red-50 text-[#DC2626] mx-auto flex items-center justify-center mb-4 border border-red-200">
          <AlertCircle className="w-8 h-8 text-[#DC2626]" />
        </div>

        <span className="text-xs font-black uppercase tracking-widest text-[#DC2626]">
          Temporary Notice
        </span>

        <h1 className="text-2xl sm:text-3xl font-black text-[#0B1B3D] font-heading mt-2 mb-3">
          Something Went Wrong
        </h1>

        <p className="text-sm text-slate-600 mb-6 leading-relaxed">
          We encountered an unexpected issue while loading this page. Our technical team has been notified. You can reload the page or connect directly with our operations team in Colombo.
        </p>

        <div className="space-y-3">
          <button
            onClick={() => reset()}
            className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-md flex items-center justify-center gap-2 transition-all active:scale-95 btn-shine"
          >
            <RotateCcw className="w-4 h-4 text-white" />
            <span>Reload Page</span>
          </button>

          <Link
            href="/"
            className="w-full py-3 px-4 rounded-xl font-bold text-xs text-[#0F2557] bg-[#F8FAFC] hover:bg-[#E2EAF8] border border-[#0F2557]/15 flex items-center justify-center gap-1.5 transition-all active:scale-95"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>
        </div>

        {/* Immediate Direct Contact Fallback Strip */}
        <div className="pt-6 border-t border-slate-100 mt-6 space-y-2">
          <p className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
            Need Immediate Assistance?
          </p>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <a
              href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
              className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-[#0F2557] hover:bg-slate-100 transition-all"
            >
              <Phone className="w-3.5 h-3.5 text-[#DC2626]" />
              <span>011 436 1614</span>
            </a>
            <a
              href={`https://wa.me/${cleanWa}?text=Hello%20Target%20Environmental%20Services!%20I%20need%20assistance.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-[#16A34A] hover:bg-emerald-100 transition-all"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
