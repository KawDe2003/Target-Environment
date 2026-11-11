import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Home, Sparkles } from "@/components/icons";

export const metadata: Metadata = {
  title: "Page Not Found | Target Environment Services — Cleaning in Kotahena, Colombo",
};

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex items-center justify-center bg-slate-50 px-4 py-16">
      <div className="max-w-md w-full text-center bg-white p-8 sm:p-10 rounded-3xl shadow-lg border border-slate-200">
        <div className="w-16 h-16 rounded-2xl bg-[#EAF6F2] text-[#0B5351] mx-auto flex items-center justify-center mb-4">
          <Sparkles className="w-8 h-8 text-[#3E8E5A]" />
        </div>

        <span className="text-xs font-black uppercase tracking-widest text-[#0B5351]">
          Error 404
        </span>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1C2B2A] font-heading mt-1 mb-3">
          Page Not Found
        </h1>

        <p className="text-sm text-slate-600 mb-8 leading-relaxed">
          The page you are looking for may have been moved. Let&apos;s get you back on track!
        </p>

        <div className="space-y-3">
          <Link
            href="/"
            className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-[#1C2B2A] bg-[#F2A341] hover:bg-[#D98C2E] shadow-sm flex items-center justify-center gap-2 transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>

          <Link
            href="/services"
            className="w-full py-3 px-4 rounded-xl font-semibold text-xs text-[#0B5351] bg-[#EAF6F2] hover:bg-[#d8ece5] flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>Browse Cleaning Services</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </main>
  );
}
