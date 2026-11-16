"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BEFORE_AFTER_ITEMS } from "@/lib/config";
import { MapPin, ArrowRight } from "@/components/icons";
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
      {/* Header (No Eyebrow) */}
      <section className="bg-gradient-to-b from-[#F8FAFC] to-white py-16 md:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="fluid-h1 font-extrabold text-[#0B1B3D] tracking-tight max-w-4xl mx-auto">
            Before &amp; After Cleaning Gallery
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#0B1B3D]/80 max-w-2xl mx-auto leading-relaxed">
            Drag the interactive slider handles on any card to see real transformation results across Colombo properties.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  selectedCategory === cat
                    ? "bg-[#0F2557] text-white shadow-sm"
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
                  className="bg-white rounded-3xl p-5 sm:p-6 shadow-sm border border-slate-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-bold text-[#0F2557] bg-[#F8FAFC] px-3 py-1 rounded-full border border-[#0F2557]/20">
                        {item.category}
                      </span>
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#0F2557]" />
                        <span>{item.location}</span>
                      </span>
                    </div>

                    <h2 className="text-lg sm:text-xl font-bold text-[#0B1B3D] font-heading mb-2">
                      {item.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Quick 1-Click Comparison Presets */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs text-slate-500">Drag or click presets:</span>
                      <div className="flex items-center gap-1.5 bg-[#F8FAFC] p-1 rounded-xl text-xs font-semibold">
                        <button
                          type="button"
                          onClick={() => updatePosition(item.id, 100)}
                          className={`px-2.5 py-0.5 rounded-lg transition-all ${pos === 100 ? "bg-white text-[#0B1B3D] shadow-xs font-bold" : "text-slate-600 hover:text-[#0F2557]"}`}
                        >
                          Before
                        </button>
                        <button
                          type="button"
                          onClick={() => updatePosition(item.id, 50)}
                          className={`px-2.5 py-0.5 rounded-lg transition-all ${pos === 50 ? "bg-[#0F2557] text-white shadow-xs font-bold" : "text-slate-600 hover:text-[#0F2557]"}`}
                        >
                          50/50
                        </button>
                        <button
                          type="button"
                          onClick={() => updatePosition(item.id, 0)}
                          className={`px-2.5 py-0.5 rounded-lg transition-all ${pos === 0 ? "bg-white text-[#0B1B3D] shadow-xs font-bold" : "text-slate-600 hover:text-[#0F2557]"}`}
                        >
                          After
                        </button>
                      </div>
                    </div>

                    {/* Interactive Slider with Distinct Images per Pair */}
                    <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden select-none border border-slate-200 mb-4">
                      {/* After view (Base) */}
                      <div className="absolute inset-0">
                        <Image
                          src={item.afterImage}
                          alt={item.afterAlt}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute top-3 right-3 bg-[#0F2557] text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md z-10">
                          AFTER
                        </div>
                      </div>

                      {/* Before view (Clipped) */}
                      <div
                        className="absolute inset-0 overflow-hidden"
                        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
                      >
                        <Image
                          src={item.beforeImage}
                          alt={item.beforeAlt}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute top-3 left-3 bg-[#0B1B3D] text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md z-10">
                          BEFORE
                        </div>
                      </div>

                      {/* Divider Handle */}
                      <div
                        className="absolute top-0 bottom-0 w-1 bg-white shadow-md z-20 pointer-events-none"
                        style={{ left: `${pos}%` }}
                      >
                        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-[#0F2557] shadow-xl flex items-center justify-center border-2 border-[#0F2557]">
                          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
                          </svg>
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

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500">Eco-safe restorative clean</span>
                    <Link
                      href={`/pricing?service=${item.category === "Kitchen" ? "residential-house-cleaning" : item.category === "Bathroom" ? "deep-cleaning" : item.category === "Carpet & Upholstery" ? "carpet-upholstery-cleaning" : "post-construction-cleaning"}`}
                      className="font-bold text-[#0F2557] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Get a Quote for this Service</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </main>
  );
}
