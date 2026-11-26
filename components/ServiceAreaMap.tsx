"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { MapPin, Check, Clock, MessageSquare, ArrowRight } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

export default function ServiceAreaMap() {
  const [selectedArea, setSelectedArea] = useState<string>("Kotahena");
  const [selectedZone, setSelectedZone] = useState<"all" | "colombo-central" | "colombo-north" | "suburbs">("all");
  const [isMapLoaded, setIsMapLoaded] = useState<boolean>(false);
  const [isMapInteractive, setIsMapInteractive] = useState<boolean>(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setIsMapLoaded(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsMapLoaded(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px" }
    );
    observer.observe(mapContainerRef.current);
    return () => observer.disconnect();
  }, []);

  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const whatsappUrl = hasWa
    ? `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
        `Hello Target Environmental Services! Are you available to clean my property in ${selectedArea}, Colombo?`
      )}`
    : "/contact";

  // Grouped areas by geographic zones
  const ZONES = [
    {
      id: "colombo-north",
      name: "Colombo 9–15 (Depot & North Hub)",
      description: "Direct dispatch from Grandpass / Colombo 14 central depot & Kotahena base",
      areas: [
        { name: "Grandpass & Jethawana", postal: "Colombo 14", tag: "Central HQ" },
        { name: "Kotahena", postal: "Colombo 13", tag: "North Hub" },
        { name: "Hultsdorf & Law Chambers", postal: "Colombo 12", tag: "Corporate Core" },
        { name: "Maradana & Panchikawatte", postal: "Colombo 10", tag: "Fast Dispatch" },
        { name: "Dematagoda & Orugodawatta", postal: "Colombo 9", tag: "Industrial Hub" },
        { name: "Mutwal & Mattakkuliya", postal: "Colombo 15", tag: "Harbor Route" },
      ],
    },
    {
      id: "colombo-central",
      name: "Colombo 1–8 (Commercial & South Core)",
      description: "High-density corporate, diplomatic & residential coverage",
      areas: [
        { name: "Fort & Pettah", postal: "Colombo 1 & 11", tag: "Commercial" },
        { name: "Slave Island & Union Place", postal: "Colombo 2", tag: "Offices" },
        { name: "Kollupitiya", postal: "Colombo 3", tag: "High-Rise" },
        { name: "Bambalapitiya", postal: "Colombo 4", tag: "Condos" },
        { name: "Cinnamon Gardens", postal: "Colombo 7", tag: "Residencies" },
        { name: "Borella", postal: "Colombo 8", tag: "Central" },
        { name: "Havelock Town & Kirulapone", postal: "Colombo 5 & 6", tag: "Apartments" },
        { name: "Wellawatte", postal: "Colombo 6", tag: "Coastal Residencies" },
      ],
    },
    {
      id: "suburbs",
      name: "Greater Colombo Suburbs",
      description: "Western Province dedicated service routes",
      areas: [
        { name: "Dehiwala & Mount Lavinia", postal: "Suburbs South", tag: "Daily Routes" },
        { name: "Nugegoda & Kohuwala", postal: "Suburbs Southeast", tag: "Daily Routes" },
        { name: "Rajagiriya & Nawala", postal: "Suburbs East", tag: "Daily Routes" },
        { name: "Battaramulla & Pelawatte", postal: "Admin Capital", tag: "Daily Routes" },
      ],
    },
  ];

  const currentAreaObj =
    SITE_CONFIG.serviceAreas.find((a) => a.name === selectedArea) || SITE_CONFIG.serviceAreas[0];

  return (
    <section className="py-10 sm:py-16 md:py-24 bg-[#F8FAFC] border-t border-[#E2E8F0] scroll-mt-20" id="service-areas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#0F2557] text-xs font-bold mb-3 border border-[#E2E8F0] shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
            <span>Service Coverage Matrix</span>
          </div>
          <h2 className="fluid-h2 font-black text-[#0B1B3D] tracking-tight">
            Serving Kotahena, Colombo 1–15 &amp; Suburbs
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Headquartered at No. 38, Jethawana Road, Grandpass, Colombo 14 (Postal Code 01400), our mobile cleaning teams provide daily on-site service across all Colombo postal districts and Western Province suburban hubs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Map Embed Card with IntersectionObserver Lazy Loading Facade */}
          <div
            ref={mapContainerRef}
            className="lg:col-span-7 bg-white rounded-2xl p-4 sm:p-5 shadow-xs border border-[#E2E8F0] overflow-hidden card-hover-lift"
          >
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-xl overflow-hidden border border-[#E2E8F0] bg-slate-100 flex items-center justify-center">
              {/* Map Loading Fallback & Context Badge */}
              <div className="absolute top-3 right-3 z-20 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-[#E2E8F0] shadow-md text-xs flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A] animate-pulse" />
                <span className="font-bold text-[#0B1B3D] hidden sm:inline">Active Operations Hub:</span>
                <span className="text-[#0F2557] font-semibold">Colombo 14 Grandpass</span>
              </div>

              {isMapLoaded ? (
                <>
                  <iframe
                    title="Target Environmental Services Company Headquarters Colombo Location"
                    src="https://maps.google.com/maps?q=Jethawana%20Road,%20Colombo,%20Sri%20Lanka&t=&z=14&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className={`w-full h-full relative z-0 animate-fade-in ${
                      isMapInteractive ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                  />

                  {/* Scroll-safe Touch Shield until user chooses to pan/zoom */}
                  {!isMapInteractive ? (
                    <button
                      type="button"
                      onClick={() => setIsMapInteractive(true)}
                      className="absolute inset-0 z-10 flex items-end justify-center p-3 sm:p-4 bg-gradient-to-t from-[#0B1B3D]/40 via-transparent to-transparent group focus:outline-none focus:ring-2 focus:ring-[#0F2557] cursor-pointer"
                      aria-label="Enable interactive map pan and zoom"
                    >
                      <span className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-xl bg-white/95 text-[#0F2557] text-xs font-bold shadow-lg border border-slate-200 group-hover:bg-[#0F2557] group-hover:text-white transition-colors">
                        <MapPin className="w-4 h-4 text-[#DC2626] group-hover:text-white" />
                        <span>Tap to Zoom &amp; Pan Map</span>
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsMapInteractive(false)}
                      className="absolute bottom-3 left-3 z-20 px-3 py-1.5 min-h-[36px] rounded-lg bg-[#0B1B3D]/90 text-white text-[11px] font-bold shadow-md border border-white/20 hover:bg-[#0F2557] transition-colors"
                    >
                      Lock Map Scroll
                    </button>
                  )}
                </>
              ) : (
                <div className="flex flex-col items-center justify-center p-6 text-center text-slate-500 space-y-2">
                  <div className="w-12 h-12 rounded-xl bg-slate-200 animate-pulse flex items-center justify-center text-[#0F2557]">
                    <MapPin className="w-6 h-6 text-[#DC2626]" />
                  </div>
                  <span className="text-xs font-bold text-[#0F2557]">
                    Target Environmental Services HQ • Grandpass Colombo 14
                  </span>
                  <span className="text-[11px] text-slate-600 font-medium">Loading interactive map...</span>
                </div>
              )}
            </div>

            <div className="mt-4 p-3.5 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#0B1B3D]">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626] shrink-0" />
                <span className="font-bold text-[#0B1B3D]">Central Depot &amp; Dispatch:</span>
                <span className="text-slate-600">No. 38, Jethawana Road, Grandpass, Colombo 14 (Postal Code 01400)</span>
              </div>
              <span className="text-[11px] font-bold text-[#0F2557] bg-white px-3 py-1 rounded-lg border border-[#E2E8F0] shrink-0 shadow-2xs">
                Grandpass &amp; Kotahena Hub
              </span>
            </div>
          </div>

          {/* Grouped Zone Neighborhood Selector */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-xs">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-base sm:text-lg font-bold text-[#0B1B3D] font-heading flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#0F2557]" />
                  <span>Select Neighborhood Zone</span>
                </h3>
              </div>
              <p className="text-xs text-slate-500 mb-4 leading-relaxed">
                Grouped by operational zones for fast dispatch across Colombo:
              </p>

              {/* Zone Filter Buttons with >=44px Mobile Tap Targets */}
              <div className="grid grid-cols-3 gap-1.5 mb-4 p-1 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setSelectedZone("all")}
                  className={`min-h-[44px] py-2 px-2.5 rounded-lg transition-all flex items-center justify-center text-center ${
                    selectedZone === "all" ? "bg-white text-[#0F2557] shadow-xs font-black" : "text-slate-600 hover:text-[#0B1B3D]"
                  }`}
                >
                  All Zones
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedZone("colombo-north")}
                  className={`min-h-[44px] py-2 px-2.5 rounded-lg transition-all flex items-center justify-center text-center ${
                    selectedZone === "colombo-north" ? "bg-white text-[#0F2557] shadow-xs font-black" : "text-slate-600 hover:text-[#0B1B3D]"
                  }`}
                >
                  Col 9–15 (HQ)
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedZone("colombo-central")}
                  className={`min-h-[44px] py-2 px-2.5 rounded-lg transition-all flex items-center justify-center text-center ${
                    selectedZone === "colombo-central" ? "bg-white text-[#0F2557] shadow-xs font-black" : "text-slate-600 hover:text-[#0B1B3D]"
                  }`}
                >
                  Col 1–8
                </button>
              </div>

              {/* Grouped Area Pills Container - Natural mobile flow, smooth scroll on desktop */}
              <div className="space-y-4 sm:max-h-[340px] sm:overflow-y-auto pr-1 overscroll-contain">
                {ZONES.filter((z) => selectedZone === "all" || z.id === selectedZone).map((zone) => (
                  <div key={zone.id}>
                    <div className="flex items-center justify-between pb-1 mb-2 border-b border-slate-100">
                      <span className="text-[11px] font-bold text-[#0B1B3D] uppercase tracking-wider">
                        {zone.name}
                      </span>
                      <span className="text-[10px] text-slate-500 font-medium">
                        {zone.areas.length} locations
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {zone.areas.map((area, idx) => {
                        const isSelected = selectedArea === area.name;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setSelectedArea(area.name)}
                            className={`p-2.5 min-h-[44px] rounded-xl text-left flex items-center justify-between gap-2 btn-pressable transition-all duration-150 ${
                              isSelected
                                ? "bg-[#0F2557] text-white shadow-xs font-semibold scale-101"
                                : "bg-[#F8FAFC] text-[#0B1B3D] hover:bg-slate-200/50 border border-[#E2E8F0]"
                            }`}
                          >
                            <span className="break-words leading-tight text-xs font-medium pr-1">
                              {area.name}
                            </span>
                            <span
                              className={`text-[10px] shrink-0 font-mono font-semibold ${
                                isSelected ? "text-white/85" : "text-slate-500"
                              }`}
                            >
                              {area.postal}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Real-time Suburb Confirmation Card */}
              <div className="mt-4 p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#0B1B3D] space-y-2 mr-0 md:mr-14 lg:mr-0">
                <div className="flex items-center justify-between font-bold text-sm text-[#0F2557]">
                  <span>Selected: {selectedArea}</span>
                  <span className="text-[11px] font-bold text-[#16A34A] flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" />
                    Active Coverage
                  </span>
                </div>
                <p className="text-slate-600 text-[11px]">
                  Daily scheduled cleaning crews and emergency shift deployments available across {selectedArea}.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    if (typeof window !== "undefined") {
                      e.preventDefault();
                      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
                    }
                  }}
                  className="w-full mt-2 py-2.5 px-3 rounded-xl font-bold text-xs text-white bg-[#16A34A] hover:bg-[#15803D] transition-all flex items-center justify-center gap-2 shadow-2xs active:scale-98"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-white" />
                  <span>Check Availability in {selectedArea}</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
