"use client";

import React, { useEffect, useState } from "react";

interface MobileCarouselIndicatorsProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  total: number;
  className?: string;
}

/** Tracks horizontal snap-carousel scroll position and renders mobile pagination pills. */
export default function MobileCarouselIndicators({
  containerRef,
  total,
  className = "",
}: MobileCarouselIndicatorsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || total <= 1) return;

    const handleScroll = () => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) {
        setActiveIndex(0);
        return;
      }
      const ratio = Math.min(1, Math.max(0, el.scrollLeft / maxScroll));
      setActiveIndex(Math.round(ratio * (total - 1)));
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, [containerRef, total]);

  const scrollToCard = (index: number) => {
    const el = containerRef.current;
    if (!el || total <= 1) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const targetLeft = (index / (total - 1)) * maxScroll;
    el.scrollTo({ left: targetLeft, behavior: "smooth" });
  };

  if (total <= 1) return null;

  return (
    <div
      className={`sm:hidden flex items-center justify-center gap-1 pt-1 pb-2 ${className}`}
      role="navigation"
      aria-label="Carousel pagination"
    >
      {Array.from({ length: total }).map((_, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={idx}
            type="button"
            onClick={() => scrollToCard(idx)}
            className="p-1.5 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#0F2557] rounded-full"
            aria-label={`View item ${idx + 1} of ${total}`}
            aria-current={isActive ? "true" : undefined}
          >
            <span
              className={`h-1.5 rounded-full transition-all duration-200 block ${
                isActive ? "w-5 bg-[#0F2557]" : "w-1.5 bg-slate-300"
              }`}
            />
          </button>
        );
      })}
      <span className="ml-2 text-[11px] font-bold text-slate-600 tabular-nums">
        {activeIndex + 1}/{total}
      </span>
    </div>
  );
}
