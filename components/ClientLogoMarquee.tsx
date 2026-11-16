"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowLeft, Building2, MapPin } from "lucide-react";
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
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#D9252A] animate-pulse" />
            <span className="text-xs font-extrabold text-[#1B3B8B] tracking-wide uppercase">
              Ongoing National Client Base
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-500 hidden sm:inline">
              Scroll Direction:
            </span>
            <div className="inline-flex rounded-xl p-1 bg-[#F0F4FA] border border-[#1B3B8B]/15">
              <button
                type="button"
                onClick={() => setDirection("left")}
                className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                  direction === "left"
                    ? "bg-[#1B3B8B] text-white shadow-xs"
                    : "text-[#1B3B8B] hover:bg-white/60"
                }`}
                title="Move from Right to Left"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="text-[11px]">Right to Left</span>
              </button>
              <button
                type="button"
                onClick={() => setDirection("right")}
                className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                  direction === "right"
                    ? "bg-[#1B3B8B] text-white shadow-xs"
                    : "text-[#1B3B8B] hover:bg-white/60"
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
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />

        {/* Right Fade Mask */}
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

        {/* Scrolling Inner Track */}
        <div
          className={
            direction === "left"
              ? "animate-marquee-left flex items-center gap-6 sm:gap-7"
              : "animate-marquee-right flex items-center gap-6 sm:gap-7"
          }
        >
          {marqueeItems.map((client, idx) => {
            const isDuplicate = idx >= clientsWithLogos.length;
            return (
              <div
                key={`${client.id}-${idx}`}
                aria-hidden={isDuplicate ? true : undefined}
                className="shrink-0 group flex items-center gap-4 px-5 py-4 bg-white rounded-2xl border border-slate-200/90 hover:border-[#1B3B8B]/40 shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer min-w-[340px] sm:min-w-[420px] max-w-[460px]"
              >
                {/* Prominent Large Logo Box (Expanded for Maximum Visibility) */}
                <div className="relative w-32 sm:w-40 h-22 sm:h-24 shrink-0 bg-white rounded-xl p-2 border border-slate-200/90 shadow-2xs flex items-center justify-center overflow-hidden group-hover:border-[#1B3B8B]/40 transition-colors">
                  {client.logo ? (
                    <Image
                      src={client.logo}
                      alt={isDuplicate ? "" : `${client.name} logo`}
                      width={160}
                      height={96}
                      className="max-w-full max-h-full object-contain filter group-hover:scale-105 transition-transform duration-200"
                    />
                  ) : (
                    <Building2 className="w-10 h-10 text-[#1B3B8B]" />
                  )}
                </div>

                {/* Client Name & Details */}
                <div className="flex-1 min-w-0 text-left space-y-1">
                  <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#D9252A] block leading-tight">
                    {client.category.split("&")[0].trim()}
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-[#0F1E36] font-heading leading-snug line-clamp-2 group-hover:text-[#1B3B8B] transition-colors">
                    {client.shortName || client.name}
                  </h4>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-[#1B3B8B] shrink-0" />
                    <span className="whitespace-normal leading-tight text-[11px]">{client.location.split(",")[0]}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
