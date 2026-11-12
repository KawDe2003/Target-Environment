"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Check, Clock, Sparkles } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

export default function ServiceAreaMap() {
  const [selectedArea, setSelectedArea] = useState<string>("Kotahena");

  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const whatsappUrl = hasWa
    ? `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
        `Hello Target Environment Services! Are you available to clean my property in ${selectedArea}, Colombo?`
      )}`
    : "/contact";

  const currentAreaObj = SITE_CONFIG.serviceAreas.find((a) => a.name === selectedArea) || SITE_CONFIG.serviceAreas[0];

  return (
    <section className="py-16 md:py-24 bg-[#F0F4FA]/40 border-t border-slate-200" id="service-areas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#1B3B8B] text-xs font-bold mb-3 border border-[#1B3B8B]/15 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#D9252A]" />
            <span>Operational Reach</span>
          </div>
          <h2 className="fluid-h2 font-black text-[#0F1E36] tracking-tight">
            Serving Kotahena &amp; Greater Colombo
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Headquartered at No. 38, Jethawana Road, Colombo 14 (near Kotahena), our mobile cleaning teams provide prompt on-site service across all Colombo postal districts and adjoining suburban hubs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Map Embed Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-4 shadow-md border border-slate-200 overflow-hidden card-hover-lift">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden border border-slate-100">
              <iframe
                title="Target Environmental Services Company Headquarters Colombo Location"
                src="https://maps.google.com/maps?q=Jethawana%20Road,%20Colombo,%20Sri%20Lanka&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>

            <div className="mt-4 p-3 bg-[#F0F4FA] rounded-xl flex items-center justify-between text-xs text-[#0F1E36]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D9252A]" />
                <span className="font-bold text-[#0F1E36]">Headquarters &amp; Dispatch Base:</span>
                <span>No. 38, Jethawana Road, Colombo 14</span>
              </div>
              <span className="text-[11px] font-bold text-[#1B3B8B] bg-white px-2.5 py-1 rounded-lg border border-[#1B3B8B]/20">
                Colombo 14 HQ
              </span>
            </div>
          </div>

          {/* Interactive Suburbs Selector (Enhanced UX) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <h3 className="text-base sm:text-lg font-bold text-[#0F1E36] mb-2 font-heading flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#1B3B8B]" />
                <span>Select Your Neighborhood</span>
              </h3>
              <p className="text-xs text-slate-500 mb-4 leading-relaxed">
                Click your area to check dispatch status and schedule arrival:
              </p>

              {/* Suburb Pills Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs max-h-56 overflow-y-auto pr-1">
                {SITE_CONFIG.serviceAreas.map((area, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedArea(area.name)}
                    className={`p-2 rounded-xl text-left flex items-center justify-between btn-pressable transition-all duration-150 ${
                      selectedArea === area.name
                        ? "bg-[#1B3B8B] text-white shadow-xs font-semibold scale-101"
                        : "bg-[#F0F4FA]/70 text-[#0F1E36] hover:bg-[#F0F4FA] border border-slate-200"
                    }`}
                  >
                    <span className="truncate pr-1">{area.name}</span>
                    <span className={`text-[10px] ${selectedArea === area.name ? "text-white/80" : "text-slate-400"}`}>
                      {area.postal}
                    </span>
                  </button>
                ))}
              </div>

              {/* Real-time Suburb Confirmation Card */}
              <div key={currentAreaObj.name} className="mt-4 p-4 rounded-2xl bg-[#F0F4FA] border border-[#1B3B8B]/20 text-xs text-[#0F1E36] space-y-2 animate-fade-in">
                <div className="flex items-center justify-between font-bold text-sm text-[#1B3B8B]">
                  <span>{currentAreaObj.name} ({currentAreaObj.postal})</span>
                  <span className="text-[10px] bg-white px-2 py-0.5 rounded-full text-[#22C55E] border border-[#22C55E]/30 font-bold">
                    Active Daily Route
                  </span>
                </div>
                <div className="space-y-1 text-slate-600 text-[11px]">
                  <p className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#22C55E] shrink-0" />
                    <span>Direct mobile dispatch from Colombo 14 HQ</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#22C55E] shrink-0" />
                    <span>Zero travel surcharge across Colombo 1–15</span>
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500">Need service in {selectedArea}?</span>
                {hasWa ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#1B3B8B] hover:underline"
                  >
                    Confirm slot on WhatsApp →
                  </a>
                ) : (
                  <Link
                    href={`/pricing?area=${encodeURIComponent(selectedArea)}`}
                    className="font-bold text-[#1B3B8B] hover:underline"
                  >
                    Get instant quote →
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
