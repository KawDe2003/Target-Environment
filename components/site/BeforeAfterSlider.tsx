"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { GripVertical } from "lucide-react";
import { BLUR_DATA_URL } from "@/lib/motion";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  title?: string;
}

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  title = "Before & After Restoration",
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(0, Math.min(100, Math.round(pct))));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(100);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl font-bold text-ink">{title}</h2>
        <span className="text-xs text-ink-muted">Drag or use arrow keys</span>
      </div>

      <div
        ref={containerRef}
        onPointerDown={(e) => {
          draggingRef.current = true;
          (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (draggingRef.current) updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        className="relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden border border-slate-200 select-none touch-none bg-mint cursor-ew-resize"
      >
        {/* After Image (base) */}
        <Image
          src={afterSrc}
          alt="After cleaning restoration"
          fill
          placeholder="blur"
          blurDataURL={BLUR_DATA_URL}
          className="object-cover pointer-events-none"
          sizes="(max-width: 1024px) 100vw, 66vw"
        />

        {/* Before Image (clipped) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={beforeSrc}
            alt="Before cleaning restoration"
            fill
            placeholder="blur"
            blurDataURL={BLUR_DATA_URL}
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 66vw"
          />
        </div>

        {/* Labels */}
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#0B1B3D]/80 text-white text-[11px] font-semibold pointer-events-none">
          Before
        </span>
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-teal/85 text-white text-[11px] font-semibold pointer-events-none">
          After
        </span>

        {/* Divider & Keyboard-accessible Handle */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Before and after comparison slider"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={position}
          onKeyDown={handleKeyDown}
          style={{ left: `${position}%` }}
          className="absolute inset-y-0 -translate-x-1/2 w-0.5 bg-white shadow-md focus-visible:outline-2 focus-visible:outline-gold"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white text-teal border border-slate-300 shadow-md flex items-center justify-center">
            <GripVertical className="w-4 h-4" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
