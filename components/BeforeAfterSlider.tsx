"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, MapPin } from "@/components/icons";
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
    <section className="py-16 md:py-24 bg-slate-50 border-t border-slate-200/70" id="before-after">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-100 text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>Visible Transformation</span>
          </div>
          <h2 className="fluid-h2 font-extrabold text-[#0F172A] tracking-tight">
            Real Proof: Before &amp; After Restoration
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Drag the interactive slider below to see how our eco-friendly techniques dissolve stubborn grease, hard-water mineral deposits, and grime across Colombo properties.
          </p>
        </div>

        {/* Tab Selectors */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {items.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveItemIndex(idx);
                setSliderPosition(50);
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeItemIndex === idx
                  ? "bg-[#0D9488] text-white shadow-md"
                  : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              {item.category}: {item.title.split(" ")[0]}
            </button>
          ))}
        </div>

        {/* Interactive Comparison Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-4 sm:p-6 shadow-xl border border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-heading">
                {current.title}
              </h3>
              <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                <MapPin className="w-3.5 h-3.5 text-[#0D9488]" />
                <span>{current.location}</span>
                <span className="text-slate-300">•</span>
                <span className="font-semibold text-teal-700">{current.category} Clean</span>
              </div>
            </div>
            <span className="text-xs text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
              Slide horizontally to compare
            </span>
          </div>

          {/* Slider Container */}
          <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden select-none shadow-inner border border-slate-200">
            {/* After Image View (Underneath full width) */}
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-900 to-slate-900 flex flex-col items-center justify-center text-white">
              {current.category === "Kitchen" ? (
                <Image
                  src="/images/kitchen-before-after.jpg"
                  alt="Restored kitchen after deep cleaning"
                  fill
                  className="object-cover"
                />
              ) : current.category === "Carpet & Upholstery" ? (
                <Image
                  src="/images/carpet-restoration.jpg"
                  alt="Restored office carpet after deep cleaning"
                  fill
                  className="object-cover"
                />
              ) : (
                /* After Representation Graphic */
                <div className="w-full h-full rounded-xl bg-gradient-to-br from-emerald-600/30 to-teal-500/20 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center border border-emerald-400/30">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center text-[#22C55E] mb-3">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <span className="text-xs uppercase tracking-widest font-extrabold text-emerald-300 mb-1">
                    Target Cleaned Result
                  </span>
                  <p className="text-sm sm:text-base font-bold text-white max-w-sm">
                    {current.afterAlt}
                  </p>
                  <span className="mt-3 text-xs bg-emerald-950/80 text-emerald-300 px-3 py-1 rounded-full border border-emerald-500/30 font-semibold">
                    100% Sanitized &amp; Restored
                  </span>
                </div>
              )}

              {/* Tag: After */}
              <div className="absolute top-4 right-4 bg-emerald-600 text-white text-xs font-extrabold px-3 py-1 rounded-full shadow-md z-10">
                AFTER
              </div>
            </div>

            {/* Before Image View (Clipped via clip-path) */}
            <div
              className="absolute inset-0 bg-gradient-to-tr from-amber-950 to-slate-900 flex flex-col items-center justify-center text-white overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              {current.category === "Kitchen" ? (
                <div className="relative w-full h-full filter sepia brightness-75 contrast-125">
                  <Image
                    src="/images/kitchen-before-after.jpg"
                    alt="Kitchen before cleaning"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-amber-950/40" />
                </div>
              ) : current.category === "Carpet & Upholstery" ? (
                <div className="relative w-full h-full filter grayscale contrast-125 brightness-75">
                  <Image
                    src="/images/carpet-restoration.jpg"
                    alt="Carpet before extraction cleaning"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-stone-900/40" />
                </div>
              ) : (
                /* Before Representation Graphic */
                <div className="w-full h-full rounded-xl bg-gradient-to-br from-amber-900/40 to-slate-800/80 flex flex-col items-center justify-center p-6 text-center border border-amber-500/20">
                  <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400 mb-3">
                    <span className="text-xl font-bold font-mono">DIRT</span>
                  </div>
                  <span className="text-xs uppercase tracking-widest font-extrabold text-amber-300 mb-1">
                    Initial Condition
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-amber-100 max-w-sm">
                    {current.beforeAlt}
                  </p>
                  <span className="mt-3 text-xs bg-amber-950/80 text-amber-300 px-3 py-1 rounded-full border border-amber-500/30 font-semibold">
                    Grime, Grease &amp; Mineral Scales
                  </span>
                </div>
              )}

              {/* Tag: Before */}
              <div className="absolute top-4 left-4 bg-slate-900/90 text-amber-400 text-xs font-extrabold px-3 py-1 rounded-full shadow-md z-10 border border-amber-400/30">
                BEFORE
              </div>
            </div>

            {/* Slider Dividing Bar & Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_12px_rgba(0,0,0,0.5)] z-20 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-slate-800 shadow-xl flex items-center justify-center border-2 border-[#0D9488]">
                <div className="flex items-center gap-0.5 text-xs font-black text-[#0D9488]">
                  <span>‹</span>
                  <span>›</span>
                </div>
              </div>
            </div>

            {/* Hidden native range slider for accessible interaction */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              aria-label={`Comparison slider for ${current.title}`}
              className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full z-30"
            />
          </div>

          <p className="mt-4 text-xs sm:text-sm text-slate-600 text-center">
            {current.description}
          </p>

          {showTeaserOnly && (
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Viewing case study {activeItemIndex + 1} of {items.length}
              </span>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0D9488] hover:text-[#0F766E] hover:underline"
              >
                <span>View Full Photo &amp; Case Study Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
