import React from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import { Phone, Mail, MapPin, Clock, MessageSquare, ShieldCheck, HeartHandshake, CheckCircle2 } from "@/components/icons";
import { SITE_CONFIG, SERVICES } from "@/lib/config";

export default function Footer() {
  const cleanWa = SITE_CONFIG.contact.whatsappNumber.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    "Hello Target Environment Services! I would like to book a cleaning service in Colombo."
  )}`;

  return (
    <footer className="bg-[#0F172A] text-slate-300 pt-16 pb-24 md:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Trust Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 border-b border-slate-800 text-sm">
          <div className="flex items-start gap-3.5 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            <div className="p-2.5 rounded-lg bg-teal-900/40 text-[#22C55E] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-white mb-0.5">100% Insured & Vetted</h3>
              <p className="text-slate-400 text-xs">
                Comprehensive liability coverage and police background-checked personnel across Colombo.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            <div className="p-2.5 rounded-lg bg-teal-900/40 text-[#0D9488] shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-white mb-0.5">Satisfaction Re-Clean Guarantee</h3>
              <p className="text-slate-400 text-xs">
                Not 100% satisfied with any area? We will re-clean it within 24 hours at zero extra charge.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            <div className="p-2.5 rounded-lg bg-teal-900/40 text-[#22C55E] shrink-0">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-white mb-0.5">Eco-Friendly & Non-Toxic</h3>
              <p className="text-slate-400 text-xs">
                Biodegradable plant-safe cleaning agents safe for kids, pets, and Colombo's coastal ecosystem.
              </p>
            </div>
          </div>
        </div>

        {/* Main Footer Links Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 py-12">
          {/* Brand & Context Column */}
          <div className="lg:col-span-2 space-y-4">
            <Logo variant="footer" showTagline />
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Target Environment Services is Colombo&apos;s trusted professional cleaning partner. Founded &amp; directed by <strong>{SITE_CONFIG.owner.name}</strong>, based in Kotahena, we deliver immaculate residential, commercial, and athletic fitness sanitization across Greater Colombo.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-850 border border-slate-800 text-[11px] text-teal-300">
              <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
              <span>Official Hygiene Partner of Target Fitness</span>
            </div>

            <div className="pt-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-2">
                Direct Contact Channels
              </span>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#F59E0B]" />
                  <span>Phone: <strong className="text-white">{SITE_CONFIG.contact.phoneDisplay}</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5 text-[#22C55E]" />
                  <span>WhatsApp: <strong className="text-white">{SITE_CONFIG.contact.whatsappDisplay}</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span>Email: <strong className="text-white">{SITE_CONFIG.contact.email}</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#22C55E] shrink-0 mt-0.5" />
                  <span>Address: <strong className="text-white">{SITE_CONFIG.contact.address}</strong></span>
                </li>
              </ul>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 border-l-2 border-[#0D9488] pl-2.5">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/" className="hover:text-white transition-colors">Home Page</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">All 8 Services</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">About Our Team</Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">Before & After Gallery</Link>
              </li>
              <li>
                <Link href="/testimonials" className="hover:text-white transition-colors">Client Testimonials</Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition-colors">Pricing & Instant Quote</Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">Frequently Asked Questions</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">Contact & Location</Link>
              </li>
            </ul>
          </div>

          {/* Cleaning Services List */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 border-l-2 border-[#22C55E] pl-2.5">
              Our Services
            </h4>
            <ul className="space-y-2 text-xs">
              {SERVICES.map((srv) => (
                <li key={srv.id}>
                  <Link
                    href={`/services#${srv.id}`}
                    className="hover:text-[#22C55E] transition-colors line-clamp-1"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colombo Service Areas & Working Hours */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 border-l-2 border-[#F59E0B] pl-2.5">
              Colombo Coverage
            </h4>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Serving Kotahena (HQ), Pettah, Fort, Maradana, Kollupitiya, Cinnamon Gardens, Havelock Town, Wellawatte, Dehiwala, Mount Lavinia, and Nugegoda.
            </p>
            <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 text-xs">
              <span className="text-slate-400 block mb-1 font-medium">Business Hours:</span>
              <p className="text-white font-semibold">{SITE_CONFIG.contact.workingHours}</p>
              <div className="mt-2 pt-2 border-t border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-[#22C55E]">● Active Now for Quotes</span>
                <Link href="/pricing" className="text-[#F59E0B] hover:underline font-semibold text-[11px]">
                  Book Shift →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Copyright */}
        <div className="pt-8 mt-4 border-t border-slate-800 text-xs text-slate-400 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>
            © {new Date().getFullYear()} Target Environment Services. All rights reserved. Registered cleaning contractor in Kotahena, Colombo, Sri Lanka.
          </p>

          <div className="flex items-center gap-4 text-xs">
            <span className="text-slate-400">
              Values: Eco-Safety • Integrity • Punctuality
            </span>
            <span className="text-slate-700">|</span>
            <Link href="/pricing" className="text-[#F59E0B] hover:underline font-semibold">
              Get a Free Quote
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
