"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin } from "@/components/icons";
import { BEFORE_AFTER_ITEMS } from "@/lib/config";

interface BeforeAfterSliderProps {
  showTeaserOnly?: boolean;
}

export default function BeforeAfterSlider({ showTeaserOnly = false }: BeforeAfterSliderProps) {
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0 to 100

  const items = BEFORE_AFTER_ITEMS;
  const current = items[activeItemIndex] || items[0];

  const tabLabels = [
    { category: "Kitchen", label: "Stove & Exhaust Hood" },
    { category: "Bathroom", label: "Limescale & Tile Grout" },
    { category: "Carpet & Fabric", label: "Office Stain Extraction" },
    { category: "Post-Renovation", label: "Ceramic Floor Scrubbing" },
  ];

  return (
    <section className="py-16 md:py-24 bg-[#FAFAF8] border-t border-slate-200 scroll-mt-20" id="transformations">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#1B3B8B] text-xs font-bold mb-3 border border-[#1B3B8B]/15 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#D9252A]" />
            <span>Proven On-Site Restoration</span>
          </div>
          <h2 className="fluid-h2 font-black text-[#0F1E36] tracking-tight">
            Before &amp; After Restoration Gallery
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Drag the interactive slider below to inspect how our deep restoration techniques clear stubborn grease, limescale, and grime across Colombo properties.
          </p>
        </div>

        {/* Clear Tab Selectors with Category + Specific Label */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
          {items.map((item, idx) => {
            const tab = tabLabels[idx] || { category: item.category, label: item.title };
            const isActive = activeItemIndex === idx;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveItemIndex(idx);
                  setSliderPosition(50);
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 text-left flex flex-col btn-pressable ${
                  isActive
                    ? "bg-[#1B3B8B] text-white shadow-md scale-102"
                    : "bg-white text-slate-700 hover:bg-[#F0F4FA] border border-slate-200/90 shadow-2xs"
                }`}
              >
                <span className={`text-[10px] uppercase font-extrabold ${isActive ? "text-[#93C5FD]" : "text-[#D9252A]"}`}>
                  {tab.category}
                </span>
                <span className="font-bold text-xs sm:text-sm">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Comparison Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-5 sm:p-7 shadow-md border border-slate-200 card-hover-lift">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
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
                className={`px-3 py-1.5 rounded-lg btn-pressable transition-all duration-150 ${sliderPosition === 100 ? "bg-white text-[#0F1E36] shadow-xs font-bold" : "text-slate-600 hover:text-[#1B3B8B]"}`}
              >
                Before
              </button>
              <button
                type="button"
                onClick={() => setSliderPosition(50)}
                className={`px-3 py-1.5 rounded-lg btn-pressable transition-all duration-150 ${sliderPosition === 50 ? "bg-[#1B3B8B] text-white shadow-xs font-bold" : "text-slate-600 hover:text-[#1B3B8B]"}`}
              >
                Split 50/50
              </button>
              <button
                type="button"
                onClick={() => setSliderPosition(0)}
                className={`px-3 py-1.5 rounded-lg btn-pressable transition-all duration-150 ${sliderPosition === 0 ? "bg-white text-[#0F1E36] shadow-xs font-bold" : "text-slate-600 hover:text-[#1B3B8B]"}`}
              >
                After
              </button>
            </div>
          </div>

          {/* Slider Container */}
          <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden select-none border border-slate-200">
            {/* After Image View (Underneath full width) */}
            <div className="absolute inset-0 w-full h-full">
              <Image
                src={current.afterImage}
                alt={current.afterAlt}
                fill
                className="object-cover"
                sizes="(max-width: 896px) 100vw, 896px"
              />
              <span className="absolute bottom-4 right-4 bg-[#0F1E36]/90 backdrop-blur-xs text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-md border border-white/20">
                After Clean (Restored)
              </span>
            </div>

            {/* Before Image View (Clipped by slider percentage) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <div className="relative w-full h-full min-w-[320px] sm:min-w-[640px] md:min-w-[800px]">
                <Image
                  src={current.beforeImage}
                  alt={current.beforeAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 896px) 100vw, 896px"
                />
                <span className="absolute bottom-4 left-4 bg-[#D9252A]/90 backdrop-blur-xs text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-md border border-white/20">
                  Before Clean (Original)
                </span>
              </div>
            </div>

            {/* Divider Line & Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-xl cursor-ew-resize z-20"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-[#0F1E36] shadow-xl border-2 border-[#1B3B8B] flex items-center justify-center font-bold text-xs select-none">
                ⇄
              </div>
            </div>

            {/* Hidden native range slider for accessibility & touch drag */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full z-30"
              aria-label="Comparison slider position"
            />
          </div>

          <p className="mt-4 text-xs text-slate-500 leading-relaxed text-center sm:text-left">
            {current.description}
          </p>
        </div>
      </div>
    </section>
  );
}
