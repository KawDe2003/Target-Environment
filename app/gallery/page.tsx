"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BEFORE_AFTER_ITEMS } from "@/lib/config";
import { Sparkles, MapPin, ArrowRight, CheckCircle2 } from "@/components/icons";
import CTASection from "@/components/CTASection";

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [sliderPositions, setSliderPositions] = useState<Record<string, number>>({
    "ba-1": 50,
    "ba-2": 50,
    "ba-3": 50,
    "ba-4": 50,
  });

  const categories = ["All", "Kitchen", "Bathroom", "Carpet & Upholstery", "Post-Construction"];

  const filteredItems = BEFORE_AFTER_ITEMS.filter((item) => {
    if (selectedCategory === "All") return true;
    return item.category === selectedCategory;
  });

  const updatePosition = (id: string, val: number) => {
    setSliderPositions((prev) => ({
      ...prev,
      [id]: val,
    }));
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-gradient-to-b from-teal-50 to-white py-16 md:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100/70 text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>Visual Evidence</span>
          </div>
          <h1 className="fluid-h1 font-extrabold text-[#0F172A] tracking-tight max-w-4xl mx-auto">
            Before &amp; After Cleaning Gallery
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Drag the interactive slider handles on any card to see real transformation results achieved by Target Environment Services across Colombo.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  selectedCategory === cat
                    ? "bg-[#0D9488] text-white shadow-md"
                    : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Cards Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredItems.map((item) => {
              const pos = sliderPositions[item.id] ?? 50;

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl p-5 sm:p-6 shadow-md border border-slate-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-bold text-teal-800 bg-teal-50 px-3 py-1 rounded-full border border-teal-200/60">
                        {item.category}
                      </span>
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#0D9488]" />
                        <span>{item.location}</span>
                      </span>
                    </div>

                    <h2 className="text-lg sm:text-xl font-bold text-slate-900 font-heading mb-2">
                      {item.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Interactive Slider */}
                    <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden select-none shadow-inner border border-slate-200 mb-4">
                      {/* After view */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-teal-950 to-slate-900 flex flex-col items-center justify-center text-white p-4">
                        <div className="w-full h-full rounded-xl bg-gradient-to-br from-emerald-600/30 to-teal-500/20 backdrop-blur-xs flex flex-col items-center justify-center p-4 text-center border border-emerald-400/30">
                          <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center text-[#22C55E] mb-2">
                            <Sparkles className="w-6 h-6" />
                          </div>
                          <span className="text-[10px] uppercase tracking-widest font-extrabold text-emerald-300 mb-0.5">
                            Target Cleaned Result
                          </span>
                          <p className="text-xs sm:text-sm font-bold text-white max-w-xs">
                            {item.afterAlt}
                          </p>
                        </div>
                        <div className="absolute top-3 right-3 bg-emerald-600 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-md z-10">
                          AFTER
                        </div>
                      </div>

                      {/* Before view */}
                      <div
                        className="absolute inset-0 bg-gradient-to-tr from-amber-950 to-slate-900 flex flex-col items-center justify-center text-white p-4 overflow-hidden"
                        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
                      >
                        <div className="w-full h-full rounded-xl bg-gradient-to-br from-amber-900/40 to-slate-800/80 flex flex-col items-center justify-center p-4 text-center border border-amber-500/20">
                          <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400 mb-2 font-mono font-bold text-xs">
                            DIRT
                          </div>
                          <span className="text-[10px] uppercase tracking-widest font-extrabold text-amber-300 mb-0.5">
                            Initial Condition
                          </span>
                          <p className="text-xs sm:text-sm font-semibold text-amber-100 max-w-xs">
                            {item.beforeAlt}
                          </p>
                        </div>
                        <div className="absolute top-3 left-3 bg-slate-900/90 text-amber-400 text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-md z-10 border border-amber-400/30">
                          BEFORE
                        </div>
                      </div>

                      {/* Divider Handle */}
                      <div
                        className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] z-20 pointer-events-none"
                        style={{ left: `${pos}%` }}
                      >
                        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-slate-800 shadow-xl flex items-center justify-center border-2 border-[#0D9488]">
                          <span className="text-[10px] font-black text-[#0D9488]">‹›</span>
                        </div>
                      </div>

                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={pos}
                        onChange={(e) => updatePosition(item.id, Number(e.target.value))}
                        aria-label={`Slide to compare before and after for ${item.title}`}
                        className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full z-30"
                      />
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500">
                      Drag handle to reveal comparison
                    </span>
                    <Link
                      href="/pricing"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0D9488] hover:underline"
                    >
                      <span>Book this service</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
