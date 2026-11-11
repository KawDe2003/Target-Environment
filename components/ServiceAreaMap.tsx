import React from "react";
import Link from "next/link";
import { MapPin, Phone, MessageSquare, Check, Sparkles } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

export default function ServiceAreaMap() {
  const cleanWaNumber = SITE_CONFIG.contact.whatsappNumber.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
    "Hello Target Environment Services! Are you available to clean my property in [INSERT SUBURB]?"
  )}`;

  return (
    <section className="py-16 md:py-24 bg-slate-50 border-t border-slate-200/70" id="service-areas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-100 text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>Local Coverage</span>
          </div>
          <h2 className="fluid-h2 font-extrabold text-[#0F172A] tracking-tight">
            Serving Kotahena &amp; Greater Colombo
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Headquartered in Kotahena (Colombo 13), our mobile cleaning teams provide prompt on-site service across all Colombo postal districts and adjoining suburban hubs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Map Embed Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-4 shadow-xl border border-slate-200 overflow-hidden">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden border border-slate-100">
              {/* Google Maps Embed centered on Kotahena, Colombo 13 */}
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

            <div className="mt-4 p-3 bg-teal-50/60 rounded-xl flex items-center justify-between text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0D9488]" />
                <span className="font-semibold text-slate-900">Primary Dispatch Base:</span>
                <span>Kotahena, Colombo 13, Sri Lanka</span>
              </div>
              <span className="text-[11px] font-bold text-teal-800 bg-teal-100 px-2 py-0.5 rounded">
                Rapid Arrival
              </span>
            </div>
          </div>

          {/* Colombo Suburbs List */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-[#0F172A] mb-3 font-heading flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#22C55E]" />
                <span>Areas We Cover Regularly</span>
              </h3>
              <p className="text-xs text-slate-500 mb-4 leading-relaxed">
                No extra travel surcharge applies for properties located within Colombo 1 through 15 and core suburbs:
              </p>

              <div className="grid grid-cols-2 gap-2 text-xs">
                {SITE_CONFIG.serviceAreas.map((area, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-100"
                  >
                    <Check className="w-3.5 h-3.5 text-[#22C55E] shrink-0" />
                    <div>
                      <strong className="block text-slate-800 leading-tight">{area.name}</strong>
                      <span className="text-[10px] text-slate-400">{area.postal}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex-1 py-2.5 px-4 rounded-xl font-bold text-xs text-white bg-[#0D9488] hover:bg-[#0F766E] text-center flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Check My Suburb</span>
                </a>

                <Link
                  href="/contact"
                  className="w-full sm:w-auto py-2.5 px-4 rounded-xl font-bold text-xs text-slate-800 bg-slate-100 hover:bg-slate-200 text-center transition-colors"
                >
                  Contact HQ
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
