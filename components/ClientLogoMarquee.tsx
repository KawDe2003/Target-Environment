"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Building2, MapPin } from "lucide-react";
import { VERIFIED_CLIENTS } from "@/lib/config";

interface ClientLogoMarqueeProps {
  initialDirection?: "left" | "right";
  showControls?: boolean;
  className?: string;
}

export default function ClientLogoMarquee({
  showControls = true,
  className = "",
}: ClientLogoMarqueeProps) {
  const [isTouchPaused, setIsTouchPaused] = useState(false);

  // Clients with verified logos
  const clientsWithLogos = VERIFIED_CLIENTS.filter((c) => Boolean(c.logo));

  // Split clients into two distinct groups for the two counter-scrolling rows
  const row1Base = clientsWithLogos.filter((_, idx) => idx % 2 === 0);
  const row2Base = clientsWithLogos.filter((_, idx) => idx % 2 !== 0);

  // Balance rows so each has 6 items for identical proportional track lengths
  const balancedRow1 = row1Base;
  const balancedRow2 =
    row2Base.length < row1Base.length
      ? [...row2Base, clientsWithLogos[0]]
      : row2Base;

  // Double each list for seamless infinite 0% -> -50% CSS looping
  const row1Items = [...balancedRow1, ...balancedRow1];
  const row2Items = [...balancedRow2, ...balancedRow2];

  const renderCard = (
    client: (typeof VERIFIED_CLIENTS)[0],
    key: string,
    isDuplicate: boolean
  ) => (
    <div
      key={key}
      aria-hidden={isDuplicate ? true : undefined}
      className="shrink-0 group flex items-center gap-2.5 sm:gap-6 px-3 sm:px-7 py-2.5 sm:py-6 bg-white rounded-xl sm:rounded-3xl border border-[#E2E8F0] hover:border-[#0F2557]/50 shadow-xs sm:shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer min-w-[200px] sm:min-w-[480px] md:min-w-[540px] max-w-[230px] sm:max-w-[580px]"
    >
      {/* Prominent Logo Stage Box */}
      <div className="relative w-18 sm:w-56 md:w-60 h-13 sm:h-34 md:h-36 shrink-0 bg-white rounded-lg sm:rounded-2xl p-1.5 sm:p-5 border border-slate-200 shadow-2xs flex items-center justify-center overflow-hidden group-hover:border-[#0F2557]/40 group-hover:shadow-xs transition-all duration-300">
        {client.logo ? (
          <Image
            src={client.logo}
            alt={isDuplicate ? "" : `${client.name} logo`}
            width={240}
            height={144}
            className="w-full h-full max-h-[38px] sm:max-h-[105px] object-contain filter group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <Building2 className="w-6 h-6 sm:w-12 sm:h-12 text-[#0F2557]" />
        )}
      </div>

      {/* Client Name & Details */}
      <div className="flex-1 min-w-0 text-left space-y-0.5 sm:space-y-1.5">
        <span className="text-[10.5px] sm:text-xs font-black uppercase tracking-wider text-[#DC2626] block leading-tight">
          {client.category.split("&")[0].trim()}
        </span>
        <h4 className="text-xs sm:text-lg font-black text-[#0B1B3D] font-heading leading-tight sm:leading-snug line-clamp-2 group-hover:text-[#0F2557] transition-colors">
          {client.shortName || client.name}
        </h4>
        <div className="flex items-center gap-1 sm:gap-2 text-[10.5px] sm:text-sm text-slate-600 pt-0.5">
          <MapPin className="w-3 sm:w-4 h-3 sm:h-4 text-[#0F2557] shrink-0" />
          <span className="truncate leading-tight font-medium">
            {client.location.split(",")[0]}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      {/* Optional Top Status Indicator */}
      {showControls && (
        <div className="flex items-center justify-between gap-4 mb-3 sm:mb-4 px-1 sm:px-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-[#16A34A] animate-pulse" />
            <span className="text-[10px] sm:text-xs font-extrabold text-[#0F2557] tracking-wide uppercase">
              Ongoing National Client Portfolio (12 Verified Contracts)
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-[11px] text-slate-500 font-semibold bg-[#F8FAFC] px-3 py-1 rounded-full border border-[#E2E8F0]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
            <span>Dual Opposing Tracks • Hover to Pause</span>
          </div>
        </div>
      )}

      {/* Dual Marquee Track Container: Two Lines Moving in Opposite Directions */}
      <div
        className={`relative w-full overflow-hidden space-y-2.5 sm:space-y-5 py-2 sm:py-3 pause-on-hover ${
          isTouchPaused ? "[&_.animate-marquee-left]:[animation-play-state:paused] [&_.animate-marquee-right]:[animation-play-state:paused]" : ""
        }`}
        onTouchStart={() => setIsTouchPaused(true)}
        onTouchEnd={() => setIsTouchPaused(false)}
      >
        {/* Left Fade Mask */}
        <div className="absolute left-0 top-0 bottom-0 w-6 sm:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />

        {/* Right Fade Mask */}
        <div className="absolute right-0 top-0 bottom-0 w-6 sm:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

        {/* Line 1: Moving Right-to-Left (←) */}
        <div className="animate-marquee-left flex items-center gap-4 sm:gap-6">
          {row1Items.map((client, idx) =>
            renderCard(
              client,
              `r1-${client.id}-${idx}`,
              idx >= balancedRow1.length
            )
          )}
        </div>

        {/* Line 2: Moving Left-to-Right (→) (Against Line 1) */}
        <div className="animate-marquee-right flex items-center gap-4 sm:gap-6">
          {row2Items.map((client, idx) =>
            renderCard(
              client,
              `r2-${client.id}-${idx}`,
              idx >= balancedRow2.length
            )
          )}
        </div>
      </div>
    </div>
  );
}
