"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowLeft, Building2 } from "lucide-react";
import { VERIFIED_CLIENTS } from "@/lib/config";

interface ClientLogoMarqueeProps {
  initialDirection?: "left" | "right";
  showControls?: boolean;
  className?: string;
}

export default function ClientLogoMarquee({
  initialDirection = "left",
  showControls = true,
  className = "",
}: ClientLogoMarqueeProps) {
  const [direction, setDirection] = useState<"left" | "right">(initialDirection);

  // Clients with verified logos
  const clientsWithLogos = VERIFIED_CLIENTS.filter((c) => Boolean(c.logo));

  // Double the list for seamless infinite looping
  const marqueeItems = [...clientsWithLogos, ...clientsWithLogos];

  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      {/* Optional Direction & Speed Switcher */}
      {showControls && (
        <div className="flex items-center justify-between gap-4 mb-4 px-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#3E8E5A] animate-pulse" />
            <span className="text-xs font-bold text-[#0B5351] tracking-wide uppercase">
              Ongoing National Client Contracts
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-500 hidden sm:inline">
              Scroll Direction:
            </span>
            <div className="inline-flex rounded-xl p-1 bg-[#EAF6F2] border border-[#0B5351]/15">
              <button
                type="button"
                onClick={() => setDirection("left")}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                  direction === "left"
                    ? "bg-[#0B5351] text-white shadow-xs"
                    : "text-[#0B5351] hover:bg-white/60"
                }`}
                title="Move from Right to Left"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="text-[11px]">Right to Left</span>
              </button>
              <button
                type="button"
                onClick={() => setDirection("right")}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                  direction === "right"
                    ? "bg-[#0B5351] text-white shadow-xs"
                    : "text-[#0B5351] hover:bg-white/60"
                }`}
                title="Move from Left to Right"
              >
                <span className="text-[11px]">Left to Right</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Marquee Track Container with Gradient Edge Masks */}
      <div className="relative w-full overflow-hidden py-3 pause-on-hover">
        {/* Left Fade Mask */}
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />

        {/* Right Fade Mask */}
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

        {/* Scrolling Inner Track */}
        <div
          className={
            direction === "left"
              ? "animate-marquee-left flex items-center gap-5 sm:gap-6"
              : "animate-marquee-right flex items-center gap-5 sm:gap-6"
          }
        >
          {marqueeItems.map((client, idx) => (
            <div
              key={`${client.id}-${idx}`}
              className="shrink-0 group flex items-center gap-3.5 px-4 py-3 bg-white rounded-2xl border border-slate-200/90 hover:border-[#0B5351]/40 shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer min-w-[260px] sm:min-w-[300px] max-w-[340px]"
            >
              {/* Logo Box */}
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 shrink-0 bg-white rounded-xl p-1.5 border border-slate-100 flex items-center justify-center overflow-hidden">
                {client.logo ? (
                  <Image
                    src={client.logo}
                    alt={`${client.name} logo`}
                    width={64}
                    height={64}
                    className="max-w-full max-h-full object-contain filter group-hover:scale-105 transition-transform duration-200"
                  />
                ) : (
                  <Building2 className="w-7 h-7 text-[#0B5351]" />
                )}
              </div>

              {/* Client Name & Contract Scope */}
              <div className="flex-1 min-w-0 text-left">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#3E8E5A] block leading-tight">
                  {client.category.split("&")[0].trim()}
                </span>
                <h4 className="text-xs sm:text-sm font-bold text-[#1C2B2A] font-heading leading-snug line-clamp-1 group-hover:text-[#0B5351] transition-colors">
                  {client.shortName || client.name}
                </h4>
                <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-500">
                  <span className="font-semibold text-[#0B5351] bg-[#EAF6F2] px-1.5 py-0.2 rounded">
                    {client.staffCount} Staff
                  </span>
                  <span className="truncate">{client.location.split(",")[0]}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
