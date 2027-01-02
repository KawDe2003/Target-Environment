"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { Building2, MapPin, ChevronLeft, ChevronRight } from "lucide-react";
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
  const trackRef = useRef<HTMLDivElement>(null);
  const clientsWithLogos = VERIFIED_CLIENTS.filter((c) => Boolean(c.logo));

  const scrollByAmount = (direction: "left" | "right") => {
    if (!trackRef.current) return;
    const distance = direction === "left" ? -340 : 340;
    trackRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

  return (
    <div className={`relative w-full ${className}`}>
      {/* Header + Left/Right Controls */}
      <div className="flex items-center justify-between gap-4 mb-3 sm:mb-4 px-1">
        {showControls ? (
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#16A34A]" />
            <span className="text-[11px] sm:text-xs font-bold text-[#0F2557] tracking-wide uppercase">
              Our Trusted Clients
            </span>
          </div>
        ) : (
          <span className="text-xs font-semibold text-slate-600">
            Slide or use arrows to browse our clients
          </span>
        )}

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollByAmount("left")}
            aria-label="Scroll clients left"
            className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white border border-slate-200 hover:border-[#0F2557]/40 hover:bg-slate-50 text-[#0F2557] flex items-center justify-center shadow-2xs transition-colors active:scale-95"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount("right")}
            aria-label="Scroll clients right"
            className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white border border-slate-200 hover:border-[#0F2557]/40 hover:bg-slate-50 text-[#0F2557] flex items-center justify-center shadow-2xs transition-colors active:scale-95"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Movable Horizontal Carousel */}
      <div
        ref={trackRef}
        className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory py-2 px-1 no-scrollbar"
      >
        {clientsWithLogos.map((client) => (
          <div
            key={client.id}
            className="group/card shrink-0 snap-start w-[265px] sm:w-[320px] flex items-center gap-4 px-4 sm:px-5 py-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-[#0F2557]/40 transition-all duration-200"
          >
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-white border border-slate-100 flex items-center justify-center p-2 shrink-0 overflow-hidden">
              {client.logo ? (
                <Image
                  src={client.logo}
                  alt={client.shortName || client.name}
                  width={80}
                  height={80}
                  className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover/card:scale-105"
                />
              ) : (
                <Building2 className="w-8 h-8 text-[#0F2557]/40" />
              )}
            </div>

            <div className="flex flex-col min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#DC2626] truncate">
                {client.category.split("&")[0].trim()}
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#0B1B3D] leading-snug line-clamp-2 mt-0.5">
                {client.shortName || client.name}
              </span>
              <span className="text-[11px] text-slate-500 flex items-center gap-1 mt-1 truncate">
                <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                <span className="truncate">{client.location.split(",")[0]}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
