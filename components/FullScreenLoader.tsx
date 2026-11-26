"use client";

import React, { useState, useEffect } from "react";

export default function FullScreenLoader() {
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    let prefersReducedMotion = false;
    try {
      prefersReducedMotion =
        typeof window !== "undefined" &&
        Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);
    } catch {
      prefersReducedMotion = false;
    }

    const minDisplayTime = prefersReducedMotion ? 150 : 450;
    let cleanupTimer: ReturnType<typeof setTimeout> | undefined;

    const timer = setTimeout(() => {
      setLoading(false);
      // Wait for fade-out transition before removing from DOM
      cleanupTimer = setTimeout(() => {
        setMounted(false);
      }, 320);
    }, minDisplayTime);

    return () => {
      clearTimeout(timer);
      if (cleanupTimer) clearTimeout(cleanupTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      aria-label="Loading Target Environmental Services"
      aria-live="polite"
      role="status"
      onClick={() => {
        setLoading(false);
        setTimeout(() => setMounted(false), 200);
      }}
      className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#0B1B3D] text-white transition-opacity duration-300 select-none ${
        loading ? "opacity-100 pointer-events-auto cursor-pointer" : "opacity-0 pointer-events-none"
      }`}
    >
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.12)_0%,transparent_70%)] pointer-events-none" />

      {/* Target Concentric Bullseye Emblem with Smooth Ripple Effect */}
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center mb-6">
        {/* Outer Pulsing Glow Wave */}
        <div className="absolute inset-0 rounded-full border border-[#DC2626]/30 animate-ping opacity-75" />

        {/* Outer Navy Ring */}
        <div className="absolute inset-0 rounded-full border-4 border-[#1E3A8A] animate-pulse" />

        {/* Middle Crimson Ring */}
        <div className="absolute inset-3 rounded-full border-4 border-[#DC2626] animate-[spin_8s_linear_infinite]" />

        {/* Inner Target Core */}
        <div className="relative w-10 h-10 rounded-full bg-[#DC2626] flex items-center justify-center shadow-lg shadow-[#DC2626]/50">
          <div className="w-3.5 h-3.5 rounded-full bg-white animate-pulse" />
        </div>
      </div>

      {/* Corporate Brand Typography */}
      <div className="text-center space-y-1.5 px-4 relative z-10">
        <div className="flex items-center justify-center gap-2">
          <span className="text-2xl sm:text-3xl font-black tracking-tight text-[#DC2626] font-heading">
            TARGET
          </span>
          <span className="text-xs sm:text-sm font-black uppercase tracking-widest text-white border-l-2 border-slate-600 pl-2">
            ENVIRONMENTAL
          </span>
        </div>
        <p className="text-[10px] sm:text-xs font-semibold tracking-wider uppercase text-slate-300">
          Company (Pvt) Ltd • Est. 1999
        </p>
      </div>

      {/* Elegant Progress Line */}
      <div className="w-40 sm:w-52 h-1 bg-slate-800 rounded-full overflow-hidden mt-6 relative">
        <div className="h-full bg-gradient-to-r from-[#DC2626] via-red-400 to-[#DC2626] rounded-full animate-[progress_1s_ease-in-out_infinite]" />
      </div>

      <p className="text-[11px] text-slate-300 mt-3 font-medium tracking-wide">
        Colombo 14 Operations Dispatch
      </p>
    </div>
  );
}
