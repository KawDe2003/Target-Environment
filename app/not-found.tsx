import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Home, Sparkles } from "@/components/icons";

export const metadata: Metadata = {
  title: "Page Not Found | Target Environmental Services Company (Pvt) Ltd. — Colombo",
  description: "The requested page was not found. Browse professional commercial, hospital, and residential cleaning services in Colombo.",
};

export default function NotFound() {
  return (
    <main className="min-h-[75vh] flex items-center justify-center bg-slate-50 px-4 py-20">
      <div className="max-w-md w-full text-center bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-slate-200">
        <div className="w-16 h-16 rounded-2xl bg-[#F8FAFC] text-[#0F2557] mx-auto flex items-center justify-center mb-4 border border-[#0F2557]/15">
          <Sparkles className="w-8 h-8 text-[#22C55E]" />
        </div>

        <span className="text-xs font-black uppercase tracking-widest text-[#DC2626]">
          Error 404 • Page Not Found
        </span>

        <h1 className="text-2xl sm:text-3xl font-black text-[#0B1B3D] font-heading mt-2 mb-3">
          Page Not Found
        </h1>

        <p className="text-sm text-slate-600 mb-8 leading-relaxed">
          The requested page could not be located or has moved. Explore our Colombo cleaning services, transparent rates, or return to home.
        </p>

        <div className="space-y-3">
          <Link
            href="/"
            className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-md flex items-center justify-center gap-2 transition-all active:scale-98"
          >
            <Home className="w-4 h-4 text-white" />
            <span>Return to Home</span>
          </Link>

          <Link
            href="/services"
            className="w-full py-3 px-4 rounded-xl font-bold text-xs text-[#0F2557] bg-[#F8FAFC] hover:bg-[#E2EAF8] border border-[#0F2557]/15 flex items-center justify-center gap-1.5 transition-all"
          >
            <span>Browse All 8 Services</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <Link
            href="/pricing"
            className="w-full py-2.5 px-4 rounded-xl font-semibold text-xs text-slate-600 hover:text-[#0B1B3D] flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>View Pricing &amp; Cost Calculator</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
