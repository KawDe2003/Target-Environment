import React from "react";

export default function Loading() {
  return (
    <div
      aria-label="Loading page content"
      aria-live="polite"
      className="min-h-[60vh] flex flex-col items-center justify-center p-6 bg-slate-50/60"
    >
      <div className="relative w-14 h-14 mb-4">
        {/* Pulsing Target Bullseye Rings */}
        <div className="absolute inset-0 rounded-full border-4 border-[#0F2557]/20 animate-ping" />
        <div className="absolute inset-2 rounded-full border-4 border-[#DC2626] animate-pulse" />
        <div className="absolute inset-4 rounded-full bg-[#0F2557] flex items-center justify-center">
          <span className="w-2.5 h-2.5 rounded-full bg-white" />
        </div>
      </div>
      <p className="text-xs font-bold uppercase tracking-wider text-[#0F2557] animate-pulse">
        Target Environmental Services
      </p>
      <p className="text-[11px] text-slate-400 mt-1">Loading details...</p>
    </div>
  );
}
