import React from "react";
import Link from "next/link";
import { MapPin, Phone, MessageSquare, Check } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

export default function ServiceAreaMap() {
  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = SITE_CONFIG.contact.whatsappNumber.replace(/[^0-9]/g, "");
  const whatsappUrl = hasWa
    ? `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
        "Hello Target Environment Services! Are you available to clean my property in Colombo?"
      )}`
    : "/contact";

  return (
    <section className="py-16 md:py-24 bg-[#EAF6F2]/30 border-t border-[#EAF6F2]" id="service-areas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (No Eyebrow) */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="fluid-h2 font-extrabold text-[#1C2B2A] tracking-tight">
            Serving Kotahena &amp; Greater Colombo
          </h2>
          <p className="mt-3 text-base text-[#1C2B2A]/80 leading-relaxed">
            Headquartered in Kotahena (Colombo 13), our mobile cleaning teams provide prompt on-site service across Colombo postal districts and adjoining suburban hubs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Map Embed Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-4 shadow-lg border border-slate-200 overflow-hidden">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden border border-slate-100">
              <iframe
                title="Target Environment Services Kotahena Colombo Location"
                src="https://maps.google.com/maps?q=Kotahena,%20Colombo,%20Sri%20Lanka&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>

            <div className="mt-4 p-3 bg-[#EAF6F2] rounded-xl flex items-center justify-between text-xs text-[#1C2B2A]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0B5351]" />
                <span className="font-semibold text-[#1C2B2A]">Primary Dispatch Base:</span>
                <span>Kotahena, Colombo 13, Sri Lanka</span>
              </div>
              <span className="text-[11px] font-bold text-[#0B5351] bg-white px-2 py-0.5 rounded border border-[#0B5351]/20">
                Central Hub
              </span>
            </div>
          </div>

          {/* Colombo Suburbs List */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-[#1C2B2A] mb-3 font-heading flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#0B5351]" />
                <span>Areas We Cover Regularly</span>
              </h3>
              <p className="text-xs text-slate-500 mb-4 leading-relaxed">
                Coverage across Colombo 1 through 15 and core Western Province suburbs:
              </p>

              <div className="grid grid-cols-2 gap-2 text-xs">
                {SITE_CONFIG.serviceAreas.map((area, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-[#EAF6F2]/50 border border-slate-100 flex items-center justify-between"
                  >
                    <span className="font-semibold text-[#1C2B2A]">{area.name}</span>
                    <span className="text-[10px] text-slate-500">{area.postal}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                <span className="text-slate-500">Need service in another suburb?</span>
                {hasWa ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#0B5351] hover:underline flex items-center gap-1"
                  >
                    <span>Check coverage</span>
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    className="font-bold text-[#0B5351] hover:underline flex items-center gap-1"
                  >
                    <span>Contact us</span>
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
