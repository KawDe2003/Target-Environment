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
    <section className="py-16 md:py-24 bg-[#F8FAFC] border-t border-slate-200 scroll-mt-20" id="transformations">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#0F2557] text-xs font-bold mb-3 border border-[#E2E8F0] shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
            <span>Proven On-Site Restoration</span>
          </div>
          <h2 className="fluid-h2 font-black text-[#0B1B3D] tracking-tight">
            Before &amp; After Restoration Gallery
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Drag the interactive slider below to inspect how our deep restoration techniques clear stubborn grease, limescale, and grime across Colombo properties.
          </p>
        </div>

        {/* Clear Tab Selectors: Horizontal scroll on mobile (<640px), centered flex-wrap on tablet/desktop */}
        <div className="flex overflow-x-auto sm:flex-wrap items-center justify-start sm:justify-center gap-2.5 mb-6 sm:mb-8 pb-2 sm:pb-0 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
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
                className={`shrink-0 min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 text-left flex flex-col justify-center btn-pressable ${
                  isActive
                    ? "bg-[#0F2557] text-white shadow-md scale-102"
                    : "bg-white text-slate-700 hover:bg-slate-50 border border-[#E2E8F0] shadow-2xs"
                }`}
              >
                <span className={`text-[10px] uppercase font-extrabold ${isActive ? "text-slate-200" : "text-[#DC2626]"}`}>
                  {tab.category}
                </span>
                <span className="font-bold text-xs sm:text-sm whitespace-nowrap">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Comparison Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl p-5 sm:p-7 shadow-md border border-[#E2E8F0] card-hover-lift">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0B1B3D] font-heading">
                {current.title}
              </h3>
              <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                <MapPin className="w-3.5 h-3.5 text-[#0F2557]" />
                <span>{current.location}</span>
                <span className="text-slate-300">•</span>
                <span className="font-semibold text-[#0F2557]">{current.category} Clean</span>
              </div>
            </div>

            {/* Quick 1-Click Comparison Presets for Mobile & Desktop */}
            <div className="flex items-center gap-1.5 bg-[#F8FAFC] p-1 rounded-xl text-xs font-semibold border border-[#E2E8F0]">
              <button
                type="button"
                onClick={() => setSliderPosition(100)}
                className={`px-3 py-1.5 rounded-lg btn-pressable transition-all duration-150 ${sliderPosition === 100 ? "bg-white text-[#0B1B3D] shadow-xs font-bold" : "text-slate-600 hover:text-[#0F2557]"}`}
              >
                Before
              </button>
              <button
                type="button"
                onClick={() => setSliderPosition(50)}
                className={`px-3 py-1.5 rounded-lg btn-pressable transition-all duration-150 ${sliderPosition === 50 ? "bg-[#0F2557] text-white shadow-xs font-bold" : "text-slate-600 hover:text-[#0F2557]"}`}
              >
                Split 50/50
              </button>
              <button
                type="button"
                onClick={() => setSliderPosition(0)}
                className={`px-3 py-1.5 rounded-lg btn-pressable transition-all duration-150 ${sliderPosition === 0 ? "bg-white text-[#0B1B3D] shadow-xs font-bold" : "text-slate-600 hover:text-[#0F2557]"}`}
              >
                After
              </button>
            </div>
          </div>

          {/* Slider Container with Touch and Mouse Drag Support */}
          <div
            className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden select-none border border-slate-200 shadow-inner group"
            style={{ touchAction: "pan-y" }}
            id="before-after-slider-box"
          >
            {/* After Image View (Full Background) */}
            <div className="absolute inset-0 w-full h-full">
              <Image
                src={current.afterImage}
                alt={current.afterAlt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 896px) 100vw, 896px"
                loading="lazy"
              />
              {/* After badge placed safely in the top-right corner to never obstruct captions */}
              <span className="absolute top-4 right-4 z-10 bg-[#0B1B3D]/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg border border-white/20">
                After: Restored
              </span>
            </div>

            {/* Before Image View (Clipped cleanly via inset so image dimensions match 1:1) */}
            <div
              className="absolute inset-0 w-full h-full pointer-events-none"
              style={{
                clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
              }}
            >
              <Image
                src={current.beforeImage}
                alt={current.beforeAlt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 896px) 100vw, 896px"
                loading="lazy"
              />
              {/* Before badge placed safely in the top-left corner */}
              <span className="absolute top-4 left-4 z-10 bg-[#DC2626]/95 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg border border-white/20">
                Before: Original
              </span>
            </div>

            {/* Divider Line & Interactive Handle with 44x44px touch target */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl cursor-ew-resize z-20 pointer-events-none transition-transform"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white text-[#0B1B3D] shadow-2xl border-2 border-[#0F2557] flex items-center justify-center font-bold text-xs select-none pointer-events-none transform group-hover:scale-110 transition-transform">
                <span>◀ ▶</span>
              </div>
            </div>

            {/* Accessible interactive range slider covering entire frame */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full z-30 touch-pan-y"
              aria-label={`Interactive split comparison slider for ${current.title}`}
            />
          </div>

          <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <p className="text-slate-600 leading-relaxed text-center sm:text-left flex-1">
              <strong className="text-[#0B1B3D] font-bold">Treatment Scope:</strong> {current.description}
            </p>
            <span className="shrink-0 text-[11px] font-semibold text-[#0F2557] bg-white px-2.5 py-1 rounded-md border border-slate-200">
              Drag Slider or Use Preset Buttons
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
