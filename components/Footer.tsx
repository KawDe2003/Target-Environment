import React from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import { Phone, Mail, MapPin, Clock, MessageSquare, ShieldCheck, HeartHandshake, CheckCircle2 } from "@/components/icons";
import { SITE_CONFIG, SERVICES } from "@/lib/config";

export default function Footer() {
  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWa = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const whatsappUrl = hasWa
    ? `https://wa.me/${cleanWa}?text=${encodeURIComponent(
        "Hello Target Environment Services! I would like to book a cleaning service in Colombo."
      )}`
    : "/contact";

  const hasPhone = Boolean(SITE_CONFIG.contact.phoneRaw && SITE_CONFIG.contact.phoneRaw.length > 5);

  return (
    <footer className="bg-[#1C2B2A] text-slate-300 pt-16 pb-24 md:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Trust Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 border-b border-slate-800 text-sm">
          <div className="flex items-start gap-3.5 bg-white/5 p-4 rounded-xl border border-white/10">
            <div className="p-2.5 rounded-lg bg-[#0B5351] text-[#3E8E5A] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-white mb-0.5">Insured &amp; Vetted Crew</h3>
              <p className="text-slate-400 text-xs">
                Liability coverage and police background-checked personnel across Colombo.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 bg-white/5 p-4 rounded-xl border border-white/10">
            <div className="p-2.5 rounded-lg bg-[#0B5351] text-white shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-white mb-0.5">Satisfaction Re-Clean Guarantee</h3>
              <p className="text-slate-400 text-xs">
                Not satisfied with any agreed area? We will re-clean it within 24 hours at zero extra charge.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 bg-white/5 p-4 rounded-xl border border-white/10">
            <div className="p-2.5 rounded-lg bg-[#0B5351] text-[#3E8E5A] shrink-0">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-white mb-0.5">Eco-Friendly &amp; Non-Toxic</h3>
              <p className="text-slate-400 text-xs">
                Biodegradable cleaning agents safe for kids, pets, and Colombo's coastal environment.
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
              Target Environment Services provides professional residential, office, and deep cleaning services across Kotahena and Greater Colombo, Sri Lanka. Eco-friendly cleaning, vetted staff, and satisfaction guaranteed.
            </p>

            <div className="pt-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-2">
                Direct Contact Channels
              </span>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#F2A341]" />
                  <span>Phone: <strong className="text-white">{SITE_CONFIG.contact.phoneDisplay}</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5 text-[#3E8E5A]" />
                  <span>WhatsApp: <strong className="text-white">{SITE_CONFIG.contact.whatsappDisplay}</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#0B5351]" />
                  <span>Email: <strong className="text-white">{SITE_CONFIG.contact.email}</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#3E8E5A] shrink-0 mt-0.5" />
                  <span>Address: <strong className="text-white">{SITE_CONFIG.contact.address}</strong></span>
                </li>
              </ul>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 border-l-2 border-[#0B5351] pl-2.5">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/#hero" className="hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-white transition-colors">All 8 Services</Link>
              </li>
              <li>
                <Link href="/#clients" className="hover:text-white transition-colors">Major Institutional Clients</Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-white transition-colors">About Leadership &amp; HQ</Link>
              </li>
              <li>
                <Link href="/#transformations" className="hover:text-white transition-colors">Before &amp; After Gallery</Link>
              </li>
              <li>
                <Link href="/#pricing" className="hover:text-white transition-colors">Pricing &amp; Calculator</Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-white transition-colors">Frequently Asked Questions</Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-white transition-colors">Contact &amp; Colombo Office</Link>
              </li>
            </ul>
          </div>

          {/* All 8 Genuine Services */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 border-l-2 border-[#3E8E5A] pl-2.5">
              Our 8 Services
            </h4>
            <ul className="space-y-2 text-xs">
              {SERVICES.map((srv) => (
                <li key={srv.id}>
                  <Link
                    href={`/#services`}
                    className="hover:text-[#3E8E5A] transition-colors line-clamp-1"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colombo Service Areas & Working Hours */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 border-l-2 border-[#F2A341] pl-2.5">
              Colombo Coverage
            </h4>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Serving Kotahena (HQ), Pettah, Fort, Maradana, Kollupitiya, Cinnamon Gardens, Havelock Town, Wellawatte, Dehiwala, Mount Lavinia, and Nugegoda.
            </p>
            <div className="bg-white/5 p-3 rounded-lg border border-white/10 text-xs">
              <span className="text-slate-400 block mb-1 font-medium">Business Hours:</span>
              <p className="text-white font-semibold">{SITE_CONFIG.contact.workingHours}</p>
              <div className="mt-2 pt-2 border-t border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-[#3E8E5A]">● Operating Daily</span>
                {/* Prompt Item 16: Plain imperative text without appended arrows */}
                <Link href="/#contact" className="text-[#F2A341] hover:underline font-semibold text-[11px]">
                  Book Shift
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Copyright */}
        <div className="pt-8 mt-4 border-t border-slate-800 text-xs text-slate-400 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>
            © {new Date().getFullYear()} Target Environmental Services Company (Pvt) Ltd. All rights reserved. Registered contractor based in Colombo 14, Sri Lanka.
          </p>

          <div className="flex items-center gap-4 text-xs">
            <span className="text-slate-400">
              Eco-Safety • Integrity • Punctuality
            </span>
            <span className="text-slate-700">|</span>
            <Link href="/#pricing" className="text-[#F2A341] hover:underline font-semibold">
              Get a Free Quote
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
