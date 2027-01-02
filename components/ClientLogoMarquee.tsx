"use client";

import React, { useRef, useEffect, useState } from "react";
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
  const [isPaused, setIsPaused] = useState(false);
  const clientsWithLogos = VERIFIED_CLIENTS.filter((c) => Boolean(c.logo));

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setInterval(() => {
      const el = trackRef.current;
      if (!el || isPaused) return;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
      if (atEnd) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: 280, behavior: "smooth" });
      }
    }, 3000);

    return () => clearInterval(timer);
  }, [isPaused]);

  const scrollByAmount = (direction: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    if (direction === "left" && el.scrollLeft <= 4) {
      el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
      return;
    }
    if (direction === "right" && el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) {
      el.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    el.scrollBy({ left: direction === "left" ? -300 : 300, behavior: "smooth" });
  };

  return (
    <div
      className={`relative w-full ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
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

      {/* Movable Auto-Scrolling Horizontal Carousel */}
      <div
        ref={trackRef}
        className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory py-2 px-1 no-scrollbar"
      >
        {clientsWithLogos.map((client) => (
          <div
            key={client.id}
            className="group/card shrink-0 snap-start w-[240px] sm:w-[270px] flex flex-col rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-[#0F2557]/40 transition-all duration-200 overflow-hidden"
          >
            {/* Large Logo Banner on Top */}
            <div className="w-full h-36 sm:h-40 bg-[#F8FAFC] border-b border-slate-100 flex items-center justify-center p-5 overflow-hidden">
              {client.logo ? (
                <Image
                  src={client.logo}
                  alt={client.shortName || client.name}
                  width={220}
                  height={120}
                  className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover/card:scale-105"
                />
              ) : (
                <Building2 className="w-12 h-12 text-[#0F2557]/40" />
              )}
            </div>

            {/* Client Name & Text Below Logo */}
            <div className="p-4 flex flex-col min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#DC2626] truncate">
                {client.category.split("&")[0].trim()}
              </span>
              <span className="text-sm font-bold text-[#0B1B3D] leading-snug line-clamp-2 mt-1">
                {client.shortName || client.name}
              </span>
              <span className="text-xs text-slate-500 flex items-center gap-1 mt-1.5 truncate">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="truncate">{client.location.split(",")[0]}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
