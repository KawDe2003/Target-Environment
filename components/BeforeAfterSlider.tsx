"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin } from "@/components/icons";
import { BEFORE_AFTER_ITEMS } from "@/lib/config";

interface BeforeAfterSliderProps {
  showTeaserOnly?: boolean;
}

export default function BeforeAfterSlider({ showTeaserOnly = true }: BeforeAfterSliderProps) {
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0 to 100

  const items = showTeaserOnly ? BEFORE_AFTER_ITEMS.slice(0, 3) : BEFORE_AFTER_ITEMS;
  const current = items[activeItemIndex] || items[0];

  return (
    <section className="py-16 md:py-24 bg-[#F0F4FA]/50 border-t border-slate-200 scroll-mt-20" id="transformations">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#1B3B8B] text-xs font-bold mb-3 border border-[#1B3B8B]/15 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#D9252A]" />
            <span>Proven On-Site Work</span>
          </div>
          <h2 className="fluid-h2 font-black text-[#0F1E36] tracking-tight">
            Before &amp; After Restoration
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Drag the interactive slider below to inspect how our deep restoration techniques clear stubborn grease, limescale, and grime across Colombo properties.
          </p>
        </div>

        {/* Tab Selectors */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          {items.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveItemIndex(idx);
                setSliderPosition(50);
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeItemIndex === idx
                  ? "bg-[#1B3B8B] text-white shadow-xs"
                  : "bg-white text-slate-700 hover:bg-[#F0F4FA] border border-slate-200"
              }`}
            >
              {item.category}: {item.title.split(" ")[0]}
            </button>
          ))}
        </div>

        {/* Interactive Comparison Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-4 sm:p-6 shadow-md border border-slate-200 card-hover-lift">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0F1E36] font-heading">
                {current.title}
              </h3>
              <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                <MapPin className="w-3.5 h-3.5 text-[#1B3B8B]" />
                <span>{current.location}</span>
                <span className="text-slate-300">•</span>
                <span className="font-semibold text-[#1B3B8B]">{current.category} Clean</span>
              </div>
            </div>

            {/* Quick 1-Click Comparison Presets for Mobile & Desktop */}
            <div className="flex items-center gap-1.5 bg-[#F0F4FA] p-1 rounded-xl text-xs font-semibold">
              <button
                type="button"
                onClick={() => setSliderPosition(100)}
                className={`px-2.5 py-1 rounded-lg btn-pressable transition-all duration-150 ${sliderPosition === 100 ? "bg-white text-[#0F1E36] shadow-xs font-bold scale-102" : "text-slate-600 hover:text-[#1B3B8B]"}`}
              >
                Before
              </button>
              <button
                type="button"
                onClick={() => setSliderPosition(50)}
                className={`px-2.5 py-1 rounded-lg btn-pressable transition-all duration-150 ${sliderPosition === 50 ? "bg-[#1B3B8B] text-white shadow-xs font-bold scale-102" : "text-slate-600 hover:text-[#1B3B8B]"}`}
              >
                Split 50/50
              </button>
              <button
                type="button"
                onClick={() => setSliderPosition(0)}
                className={`px-2.5 py-1 rounded-lg btn-pressable transition-all duration-150 ${sliderPosition === 0 ? "bg-white text-[#0F1E36] shadow-xs font-bold scale-102" : "text-slate-600 hover:text-[#1B3B8B]"}`}
              >
                After
              </button>
            </div>
          </div>

          {/* Slider Container */}
          <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden select-none border border-slate-200">
            {/* After Image View (Underneath full width) */}
            <div className="absolute inset-0">
              <Image
                src={current.afterImage}
                alt={current.afterAlt}
                fill
                className="object-cover"
              />
              <div className="absolute top-4 right-4 bg-[#1B3B8B] text-white text-xs font-bold px-3 py-1 rounded-full shadow-md z-10">
                AFTER
              </div>
            </div>

            {/* Before Image View (Clipped via clip-path) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <Image
                src={current.beforeImage}
                alt={current.beforeAlt}
                fill
                className="object-cover"
              />
              <div className="absolute top-4 left-4 bg-[#0F1E36] text-white text-xs font-bold px-3 py-1 rounded-full shadow-md z-10">
                BEFORE
              </div>
            </div>

            {/* Divider Line & Draggable Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-20 shadow-md"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white shadow-xl border-2 border-[#1B3B8B] flex items-center justify-center text-[#1B3B8B] transition-transform duration-150 hover:scale-110 active:scale-95">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
                </svg>
              </div>
            </div>

            {/* Drag Input Range Overlay */}
            <input
              type="range"
              min={0}
              max={100}
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
              aria-label={`Comparison slider for ${current.title}`}
            />
          </div>

          {/* Caption */}
          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <p className="text-slate-600 flex-1 leading-relaxed">
              {current.description}
            </p>
            {showTeaserOnly && (
              <Link
                href="/gallery"
                className="font-bold text-[#1B3B8B] hover:underline inline-flex items-center gap-1 shrink-0"
              >
                <span>View Full Gallery</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
