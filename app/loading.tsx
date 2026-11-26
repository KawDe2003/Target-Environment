import React from "react";

export default function Loading() {
  return (
    <div
      aria-label="Loading page content"
      aria-live="polite"
      role="status"
      className="min-h-[70vh] flex flex-col items-center justify-center p-6 bg-slate-50/50"
    >
      {/* Target Concentric Bullseye Emblem */}
      <div className="relative w-16 h-16 flex items-center justify-center mb-4">
        <div className="absolute inset-0 rounded-full border-2 border-[#DC2626]/30 animate-ping opacity-75" />
        <div className="absolute inset-0 rounded-full border-2 border-[#1E3A8A] animate-pulse" />
        <div className="absolute inset-2 rounded-full border-2 border-[#DC2626] animate-[spin_4s_linear_infinite]" />
        <div className="relative w-6 h-6 rounded-full bg-[#DC2626] flex items-center justify-center shadow-md">
          <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
        </div>
      </div>

      <span className="text-xs font-bold uppercase tracking-wider text-[#0F2557] animate-pulse">
        Target Environmental Services
      </span>
      <span className="text-[11px] text-slate-600 mt-1 font-medium">Loading page content...</span>
    </div>
  );
}
