import React from "react";
import Link from "next/link";
import { ArrowRight, Home, Sparkles } from "@/components/icons";

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex items-center justify-center bg-slate-50 px-4 py-16">
      <div className="max-w-md w-full text-center bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-slate-200">
        <div className="w-16 h-16 rounded-2xl bg-teal-50 text-[#0D9488] mx-auto flex items-center justify-center mb-4">
          <Sparkles className="w-8 h-8 text-[#22C55E]" />
        </div>

        <span className="text-xs font-black uppercase tracking-widest text-[#0D9488]">
          Error 404
        </span>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] font-heading mt-1 mb-3">
          Page Spotlessly Missing
        </h1>

        <p className="text-sm text-slate-600 mb-8 leading-relaxed">
          The page you are looking for may have been moved or cleaned away. Let&apos;s get you back on track!
        </p>

        <div className="space-y-3">
          <Link
            href="/"
            className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-slate-900 bg-[#F59E0B] hover:bg-[#D97706] shadow-sm flex items-center justify-center gap-2 transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>

          <Link
            href="/services"
            className="w-full py-3 px-4 rounded-xl font-semibold text-xs text-teal-800 bg-teal-50 hover:bg-teal-100 flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>Browse Cleaning Services</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </main>
  );
}
