"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Phone,
  MessageSquare,
  ShieldCheck,
  CheckCircle,
  Building,
  Home as HomeIcon,
  Briefcase,
  MapPin,
  Clock,
  ArrowRight,
} from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";
import ClientLogoMarquee from "@/components/ClientLogoMarquee";

export default function Hero() {
  // Quick Estimate Interactive State (Human, Practical Booking Engine)
  const [propertyType, setPropertyType] = useState<"apartment" | "house" | "office">("apartment");
  const [size, setSize] = useState<number>(2); // 1, 2, 3, 4 bedrooms
  const [serviceDepth, setServiceDepth] = useState<"standard" | "deep">("standard");
  const [selectedArea, setSelectedArea] = useState<string>("Kotahena (Colombo 13)");

  const estimatedPrice = useMemo(() => {
    let base = propertyType === "apartment" ? 7500 : propertyType === "house" ? 9500 : 12000;
    let roomFactor = size * 1500;
    let depthMultiplier = serviceDepth === "deep" ? 1.45 : 1.0;
    let total = Math.round(((base + roomFactor) * depthMultiplier) / 500) * 500;
    let min = Math.round((total * 0.95) / 500) * 500;
    let max = Math.round((total * 1.05) / 500) * 500;
    return { total, min, max };
  }, [propertyType, size, serviceDepth]);

  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");

  const handleWhatsAppBooking = () => {
    const propertyLabel =
      propertyType === "apartment"
        ? `${size} Bedroom Apartment`
        : propertyType === "house"
        ? `${size} Bedroom House`
        : `Commercial Office (${size * 400} sq ft)`;

    const msg = `*CLEANING INQUIRY - TARGET ENVIRONMENTAL SERVICES*
----------------------------------------
*Service Required:* ${serviceDepth === "deep" ? "Deep Intensive Clean" : "Standard Care Clean"}
*Property Type:* ${propertyLabel}
*Location in Colombo:* ${selectedArea}
*Estimated Rate:* LKR ${estimatedPrice.min.toLocaleString()} - LKR ${estimatedPrice.max.toLocaleString()}
----------------------------------------
Hello Target Services team, I would like to confirm schedule availability for this cleaning.`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${cleanWaNumber}?text=${encoded}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="bg-slate-50 border-b border-slate-200 pt-8 pb-14 lg:pt-12 lg:pb-18 scroll-mt-20" id="hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Direct Corporate Information & Hotlines */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Real Business Identification */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-300 shadow-2xs text-xs font-semibold text-[#0F1E36]">
              <span className="w-2 h-2 rounded-full bg-[#D9252A]" />
              <span className="font-bold text-[#1B3B8B]">Target Environmental Services Company (Pvt) Ltd.</span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-500 font-medium">Est. Colombo 14</span>
            </div>

            {/* Clear, Grounded Headline (No AI Gimmick Gradients) */}
            <h1 className="fluid-h1 font-black text-[#0F1E36] tracking-tight leading-tight">
              Commercial, Industrial &amp; Residential Cleaning Services in Colombo
            </h1>

            {/* Factual, Trustworthy Subheadline */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Trusted facility care across Colombo 1–15 and Greater Colombo. Over 550+ permanent, police-vetted staff managing national aviation terminals, government ministries, state hospitals, and private residencies.
            </p>

            {/* Direct Action Hotlines (Real Sri Lankan Business Focus) */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
              <a
                href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
                className="w-full sm:w-auto min-h-[50px] px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-[#D9252A] hover:bg-[#B91C1C] shadow-sm hover:shadow transition-all duration-150 flex items-center justify-center gap-2.5 active:scale-98"
                title="Call Target Environmental Services Hotlines"
              >
                <Phone className="w-4 h-4 text-white" />
                <span>Call Hotline: 011 436 1614</span>
              </a>

              <button
                type="button"
                onClick={handleWhatsAppBooking}
                className="w-full sm:w-auto min-h-[50px] px-6 py-3.5 rounded-xl font-bold text-sm text-[#0F1E36] bg-white hover:bg-slate-50 border border-slate-300 shadow-2xs hover:shadow-xs transition-all duration-150 flex items-center justify-center gap-2.5 active:scale-98"
              >
                <MessageSquare className="w-4 h-4 text-[#22C55E]" />
                <span>WhatsApp: 077 763 8087</span>
              </button>
            </div>

            {/* Grounded Key Facts Checklist */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700 font-medium max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-slate-200">
                <CheckCircle className="w-4 h-4 text-[#22C55E] shrink-0" />
                <span>550+ Permanent Staff (Police Background Checked)</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-slate-200">
                <CheckCircle className="w-4 h-4 text-[#22C55E] shrink-0" />
                <span>BIA Airport Arrival Terminal Maintenance Partner</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-slate-200">
                <CheckCircle className="w-4 h-4 text-[#22C55E] shrink-0" />
                <span>Child &amp; Pet-Safe Eco-Friendly Formulations</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-slate-200">
                <CheckCircle className="w-4 h-4 text-[#22C55E] shrink-0" />
                <span>Free 24-Hour Supervisor Re-Clean Guarantee</span>
              </div>
            </div>
          </div>

          {/* Right Column: Grounded Quick Quote & Booking Estimator Box */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-slate-300 shadow-md p-5 sm:p-7 text-left">
              {/* Form Card Header */}
              <div className="border-b border-slate-200 pb-4 mb-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-lg text-[#0F1E36] font-heading">
                    Instant Cleaning Estimate
                  </h3>
                  <span className="text-[11px] font-bold text-[#1B3B8B] bg-[#F0F4FA] px-2.5 py-0.5 rounded-full border border-[#1B3B8B]/20">
                    Upfront LKR
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Select your property details for an estimated quote in Colombo
                </p>
              </div>

              {/* Property Type Selection */}
              <div className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1.5">Property Type</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "apartment", label: "Apartment", icon: HomeIcon },
                      { id: "house", label: "House", icon: Building },
                      { id: "office", label: "Office", icon: Briefcase },
                    ].map((t) => {
                      const Icon = t.icon;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setPropertyType(t.id as any)}
                          className={`p-2.5 rounded-xl border font-bold flex flex-col items-center gap-1 transition-all ${
                            propertyType === t.id
                              ? "bg-[#1B3B8B] text-white border-[#1B3B8B] shadow-2xs"
                              : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span>{t.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Size / Bedrooms Selector */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="font-bold text-slate-700">
                      {propertyType === "office" ? "Office Size" : "Number of Bedrooms"}
                    </label>
                    <span className="font-bold text-[#1B3B8B]">
                      {propertyType === "office"
                        ? `${size * 400} sq ft`
                        : `${size} Bedroom${size > 1 ? "s" : ""} (${size} BHK)`}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {[1, 2, 3, 4].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setSize(num)}
                        className={`py-2 rounded-xl border font-bold text-center transition-all ${
                          size === num
                            ? "bg-[#1B3B8B] text-white border-[#1B3B8B]"
                            : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        {propertyType === "office" ? `${num * 400} sqft` : `${num} BHK`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clean Type Selector */}
                <div>
                  <label className="font-bold text-slate-700 block mb-1.5">Cleaning Standard</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setServiceDepth("standard")}
                      className={`p-2.5 rounded-xl border text-left transition-all ${
                        serviceDepth === "standard"
                          ? "bg-[#F0F4FA] border-[#1B3B8B] text-[#1B3B8B]"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      <span className="font-bold block text-xs">Standard Care</span>
                      <span className="text-[10px] text-slate-500 block">Floors, dusting &amp; washrooms</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setServiceDepth("deep")}
                      className={`p-2.5 rounded-xl border text-left transition-all ${
                        serviceDepth === "deep"
                          ? "bg-[#F0F4FA] border-[#1B3B8B] text-[#1B3B8B]"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      <span className="font-bold block text-xs">Deep Intensive</span>
                      <span className="text-[10px] text-slate-500 block">Degreasing, descaling &amp; vents</span>
                    </button>
                  </div>
                </div>

                {/* Location Selector */}
                <div>
                  <label className="font-bold text-slate-700 block mb-1.5">Location in Colombo</label>
                  <div className="relative">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                    <select
                      value={selectedArea}
                      onChange={(e) => setSelectedArea(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1B3B8B]"
                    >
                      <option value="Kotahena (Colombo 13)">Kotahena (Colombo 13) - Local Base</option>
                      <option value="Fort & Pettah (Colombo 01 & 11)">Fort &amp; Pettah (Colombo 01 &amp; 11)</option>
                      <option value="Kollupitiya & Bambalapitiya (Colombo 03 & 04)">Kollupitiya &amp; Bambalapitiya (Colombo 03 &amp; 04)</option>
                      <option value="Cinnamon Gardens (Colombo 07)">Cinnamon Gardens (Colombo 07)</option>
                      <option value="Maradana & Panchikawatte (Colombo 10)">Maradana &amp; Panchikawatte (Colombo 10)</option>
                      <option value="Havelock Town & Wellawatte (Colombo 05 & 06)">Havelock Town &amp; Wellawatte (Colombo 05 &amp; 06)</option>
                      <option value="Borella & Dematagoda (Colombo 08 & 09)">Borella &amp; Dematagoda (Colombo 08 &amp; 09)</option>
                      <option value="Mutwal & Mattakkuliya (Colombo 15)">Mutwal &amp; Mattakkuliya (Colombo 15)</option>
                      <option value="Dehiwala & Mount Lavinia">Dehiwala &amp; Mount Lavinia</option>
                      <option value="Nugegoda & Kohuwala">Nugegoda &amp; Kohuwala</option>
                      <option value="Rajagiriya & Nawala">Rajagiriya &amp; Nawala</option>
                      <option value="Battaramulla & Pelawatte">Battaramulla &amp; Pelawatte</option>
                    </select>
                  </div>
                </div>

                {/* Live Estimated Price Display */}
                <div className="bg-[#F0F4FA] border border-[#1B3B8B]/20 rounded-xl p-3.5 text-center mt-3">
                  <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">
                    Estimated Pricing (No Hidden Surcharges)
                  </span>
                  <div className="text-xl sm:text-2xl font-black text-[#1B3B8B] font-heading mt-0.5">
                    LKR {estimatedPrice.min.toLocaleString()} – LKR {estimatedPrice.max.toLocaleString()}
                  </div>
                  <span className="text-[10px] text-slate-500 block mt-0.5">
                    Includes vetted crew, industrial equipment &amp; eco-detergents
                  </span>
                </div>

                {/* Booking Button */}
                <button
                  type="button"
                  onClick={handleWhatsAppBooking}
                  className="w-full py-3 px-4 rounded-xl font-bold text-xs text-white bg-[#D9252A] hover:bg-[#B91C1C] transition-all flex items-center justify-center gap-2 shadow-xs active:scale-98"
                >
                  <MessageSquare className="w-4 h-4 text-white" />
                  <span>Book This Estimate on WhatsApp</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center justify-center gap-4 text-[10px] text-slate-500 pt-1">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-[#22C55E]" />
                    <span>Police Cleared</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#1B3B8B]" />
                    <span>Quick Response</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-[#22C55E]" />
                    <span>Cash / Bank Transfer</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Real Client Trust Strip: Verified Ongoing Contracts Marquee */}
        <div className="mt-14 pt-8 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left mb-4">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-[#1B3B8B] block">
                Ongoing National Institutional Contracts
              </span>
              <p className="text-xs text-slate-600 mt-0.5">
                550+ deployed permanent cleaners across Sri Lanka’s key state facilities, universities, and commercial complexes.
              </p>
            </div>
            <Link
              href="/clients"
              className="shrink-0 px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-[#1B3B8B] text-xs font-bold border border-slate-300 transition-all flex items-center gap-1.5 shadow-2xs hover:shadow-xs"
            >
              <span>View All Clients (11)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Client Logos Ticker */}
          <ClientLogoMarquee showControls={false} initialDirection="left" />
        </div>
      </div>
    </section>
  );
}