"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { MessageSquare, Check, ArrowRight, Calculator } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

export default function PricingCalculator() {
  const [propertyType, setPropertyType] = useState<"apartment" | "house" | "office">("apartment");
  const [bedrooms, setBedrooms] = useState<number>(2);
  const [bathrooms, setBathrooms] = useState<number>(2);
  const [cleanType, setCleanType] = useState<"standard" | "deep">("standard");
  const [frequency, setFrequency] = useState<"once" | "weekly" | "biweekly">("once");

  const [addOns, setAddOns] = useState({
    oven: false,
    fridge: false,
    balcony: false,
    carpet: false,
    sofa: false,
  });

  const ADD_ON_PRICES = {
    oven: { label: "Oven & Extractor Degreasing", price: 2500 },
    fridge: { label: "Refrigerator Deep Sanitization", price: 2000 },
    balcony: { label: "Balcony Scrub & Drain Detailing", price: 3000 },
    carpet: { label: "Carpet Hot-Extraction (1 Room)", price: 3500 },
    sofa: { label: "Upholstery Sofa Shampooing", price: 4500 },
  };

  const calculatedEstimate = useMemo(() => {
    let base = 7000;
    if (propertyType === "house") base = 9500;
    if (propertyType === "office") base = 12000;

    const roomCost = bedrooms * 1800 + bathrooms * 1500;
    const depthMultiplier = cleanType === "deep" ? 1.45 : 1.0;
    let subtotal = (base + roomCost) * depthMultiplier;

    let addOnTotal = 0;
    if (addOns.oven) addOnTotal += ADD_ON_PRICES.oven.price;
    if (addOns.fridge) addOnTotal += ADD_ON_PRICES.fridge.price;
    if (addOns.balcony) addOnTotal += ADD_ON_PRICES.balcony.price;
    if (addOns.carpet) addOnTotal += ADD_ON_PRICES.carpet.price;
    if (addOns.sofa) addOnTotal += ADD_ON_PRICES.sofa.price;

    let total = subtotal + addOnTotal;

    let discount = 0;
    if (frequency === "weekly") discount = total * 0.15;
    if (frequency === "biweekly") discount = total * 0.1;

    const finalTotal = Math.round((total - discount) / 100) * 100;
    const minEstimate = Math.round((finalTotal * 0.95) / 100) * 100;
    const maxEstimate = Math.round((finalTotal * 1.05) / 100) * 100;

    return {
      finalTotal,
      minEstimate,
      maxEstimate,
      discount,
      addOnTotal,
    };
  }, [propertyType, bedrooms, bathrooms, cleanType, frequency, addOns]);

  const toggleAddOn = (key: keyof typeof addOns) => {
    setAddOns((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");

  const handleWhatsAppSend = () => {
    if (!hasWa) {
      window.location.href = "/contact";
      return;
    }
    const activeAddonsList = Object.entries(addOns)
      .filter(([, active]) => active)
      .map(([k]) => ADD_ON_PRICES[k as keyof typeof ADD_ON_PRICES].label)
      .join(", ") || "None";

    const msg = `*CALCULATOR ESTIMATE - TARGET ENVIRONMENT SERVICES*
----------------------------------------
*Property:* ${propertyType.toUpperCase()}
*Bedrooms:* ${bedrooms} | *Bathrooms:* ${bathrooms}
*Clean Depth:* ${cleanType === "deep" ? "Deep Intensive Clean" : "Standard Care Clean"}
*Frequency:* ${frequency === "weekly" ? "Weekly (15% Off)" : frequency === "biweekly" ? "Bi-Weekly (10% Off)" : "One-Time"}
*Add-ons:* ${activeAddonsList}
----------------------------------------
*Estimated Range:* LKR ${calculatedEstimate.minEstimate.toLocaleString()} - LKR ${calculatedEstimate.maxEstimate.toLocaleString()}
----------------------------------------
_Please confirm availability for my Colombo property._`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${cleanWaNumber}?text=${encoded}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="py-16 bg-white border-t border-slate-200" id="pricing-calculator">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (No Eyebrow) */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="fluid-h2 font-extrabold text-[#1C2B2A] tracking-tight">
            Estimate Your Cleaning Cost
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#1C2B2A]/80">
            Customize your layout and add-ons below for an estimated price in Sri Lankan Rupees.
          </p>

          {/* Draft pricing notice */}
          <div className="mt-3 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-900 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span>{SITE_CONFIG.draftPricingNotice}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-[#EAF6F2]/30 p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-md">
          {/* Left: Inputs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Property Type */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                1. Property Type
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: "apartment", label: "Apartment" },
                  { id: "house", label: "House / Villa" },
                  { id: "office", label: "Office / Shop" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPropertyType(item.id as any)}
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                      propertyType === item.id
                        ? "bg-[#0B5351] text-white shadow-xs"
                        : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Bedrooms & Bathrooms Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-2xl border border-slate-200">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-slate-700">Bedrooms / Main Rooms</span>
                  <span className="text-base font-extrabold text-[#0B5351]">{bedrooms}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={bedrooms}
                  onChange={(e) => setBedrooms(Number(e.target.value))}
                  aria-label="Bedrooms count"
                  className="w-full accent-[#0B5351] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>1 Bed</span>
                  <span>5+ Beds</span>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-slate-700">Bathrooms / Washrooms</span>
                  <span className="text-base font-extrabold text-[#0B5351]">{bathrooms}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="4"
                  value={bathrooms}
                  onChange={(e) => setBathrooms(Number(e.target.value))}
                  aria-label="Bathrooms count"
                  className="w-full accent-[#0B5351] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>1 Bath</span>
                  <span>4+ Baths</span>
                </div>
              </div>
            </div>

            {/* Clean Depth */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                2. Cleaning Depth
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setCleanType("standard")}
                  className={`p-3.5 rounded-2xl text-left border transition-all ${
                    cleanType === "standard"
                      ? "bg-white border-[#0B5351] ring-2 ring-[#0B5351]/20 shadow-xs"
                      : "bg-white/70 border-slate-200 hover:bg-white"
                  }`}
                >
                  <strong className="block text-xs sm:text-sm font-bold text-[#1C2B2A]">
                    Standard Care Clean
                  </strong>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Surfaces, vacuuming, mopping, bathroom &amp; kitchen refresh.
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setCleanType("deep")}
                  className={`p-3.5 rounded-2xl text-left border transition-all ${
                    cleanType === "deep"
                      ? "bg-white border-[#0B5351] ring-2 ring-[#0B5351]/20 shadow-xs"
                      : "bg-white/70 border-slate-200 hover:bg-white"
                  }`}
                >
                  <strong className="block text-xs sm:text-sm font-bold text-[#1C2B2A] flex items-center justify-between">
                    <span>Deep Restoration</span>
                    <span className="text-[10px] bg-[#EAF6F2] text-[#0B5351] px-1.5 py-0.5 rounded font-bold">
                      Intensive
                    </span>
                  </strong>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Limescale removal, inside closets, tracks, grout scrubbing.
                  </span>
                </button>
              </div>
            </div>

            {/* Frequency Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                3. Frequency Discount
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "once", label: "One-Time", discount: "Standard" },
                  { id: "biweekly", label: "Bi-Weekly", discount: "10% OFF" },
                  { id: "weekly", label: "Weekly Upkeep", discount: "15% OFF" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFrequency(item.id as any)}
                    className={`py-2 px-2.5 rounded-xl text-center border transition-all ${
                      frequency === item.id
                        ? "bg-[#0B5351] text-white border-[#0B5351]"
                        : "bg-white text-slate-700 hover:bg-slate-100 border-slate-200"
                    }`}
                  >
                    <span className="block text-xs font-bold">{item.label}</span>
                    <span
                      className={`text-[10px] ${
                        frequency === item.id ? "text-[#EAF6F2]" : "text-[#3E8E5A] font-semibold"
                      }`}
                    >
                      {item.discount}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Add-ons Checklist */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                4. Optional Add-On Specialties
              </label>
              <div className="space-y-2">
                {Object.entries(ADD_ON_PRICES).map(([key, item]) => {
                  const isChecked = addOns[key as keyof typeof addOns];
                  return (
                    <label
                      key={key}
                      onClick={() => toggleAddOn(key as keyof typeof addOns)}
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer select-none transition-all ${
                        isChecked
                          ? "bg-[#EAF6F2] border-[#0B5351]/40 text-[#1C2B2A] font-semibold"
                          : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 text-xs sm:text-sm">
                        <div
                          className={`w-4 h-4 rounded flex items-center justify-center border ${
                            isChecked
                              ? "bg-[#0B5351] border-[#0B5351] text-white"
                              : "border-slate-300 bg-white"
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span>{item.label}</span>
                      </div>
                      <span className="text-xs font-bold text-slate-600">
                        +LKR {item.price.toLocaleString()}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Summary Box */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-md flex flex-col justify-between h-full sticky top-24">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Estimate Breakdown
                </span>
                <span className="text-[11px] font-bold text-[#0B5351] bg-[#EAF6F2] px-2 py-0.5 rounded-full">
                  Colombo Coverage
                </span>
              </div>

              <div className="space-y-3 py-4 text-xs text-slate-600 border-b border-slate-100">
                <div className="flex justify-between">
                  <span>Base &amp; Layout:</span>
                  <span className="font-semibold text-slate-800">
                    {propertyType.toUpperCase()} ({bedrooms}R, {bathrooms}B)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Scope Type:</span>
                  <span className="font-semibold text-slate-800">
                    {cleanType === "deep" ? "Deep Intensive Clean" : "Standard Care Clean"}
                  </span>
                </div>
                {calculatedEstimate.addOnTotal > 0 && (
                  <div className="flex justify-between">
                    <span>Add-ons:</span>
                    <span className="font-semibold text-[#0B5351]">
                      +LKR {calculatedEstimate.addOnTotal.toLocaleString()}
                    </span>
                  </div>
                )}
                {calculatedEstimate.discount > 0 && (
                  <div className="flex justify-between text-[#3E8E5A] font-bold">
                    <span>Frequency Discount:</span>
                    <span>-LKR {calculatedEstimate.discount.toLocaleString()}</span>
                  </div>
                )}
              </div>

              {/* Final Number */}
              <div className="py-6 text-center">
                <span className="text-xs text-slate-500 uppercase tracking-widest block font-bold mb-1">
                  Draft Estimated Range
                </span>
                <div className="text-2xl sm:text-3xl font-black text-[#1C2B2A] font-heading">
                  LKR {calculatedEstimate.minEstimate.toLocaleString()} – {calculatedEstimate.maxEstimate.toLocaleString()}
                </div>
                <span className="text-[11px] text-slate-400 block mt-1">
                  Draft pricing — confirm with business owner before booking
                </span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={handleWhatsAppSend}
                className="w-full min-h-[48px] py-3.5 px-4 rounded-xl font-bold text-xs sm:text-sm text-[#1C2B2A] bg-[#F2A341] hover:bg-[#D98C2E] shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-[#1C2B2A]" />
                <span>{hasWa ? "Send Estimate via WhatsApp" : "Inquire with Cleaning Team"}</span>
              </button>
              <p className="text-[11px] text-slate-400 text-center">
                Our supervisor confirms availability upon review.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
