import React from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import { Phone, Mail, MapPin, Clock, MessageSquare, ShieldCheck, HeartHandshake, CheckCircle2 } from "@/components/icons";
import { Code2 } from "lucide-react";
import { SITE_CONFIG, SERVICES } from "@/lib/config";

export default function Footer() {
  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWa = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const whatsappUrl = hasWa
    ? `https://wa.me/${cleanWa}?text=${encodeURIComponent(
        "Hello Target Environmental Services! I would like to book a cleaning service in Colombo."
      )}`
    : "/contact";

  return (
    <footer className="bg-[#0B1B3D] text-slate-300 pt-10 sm:pt-16 pb-24 md:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Feature Strip — 3 Distinct Guarantees with crisp white titles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 pb-8 sm:pb-12 border-b border-slate-800 text-sm">
          <div className="flex items-start gap-3.5 sm:gap-4 bg-white/5 p-4 sm:p-5 rounded-2xl border border-white/10 hover:border-white/20 transition-all">
            <div className="p-2.5 sm:p-3 rounded-xl bg-[#0F2557] text-white shrink-0 shadow-xs">
              <ShieldCheck className="w-5 sm:w-7 h-5 sm:h-7" />
            </div>
            <div>
              <h3 className="font-black !text-white text-sm sm:text-base mb-1">550+ Insured &amp; Vetted Crew</h3>
              <p className="text-slate-200 text-xs leading-relaxed">
                Full liability coverage and police background-checked permanent personnel across Colombo.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 sm:gap-4 bg-white/5 p-4 sm:p-5 rounded-2xl border border-white/10 hover:border-white/20 transition-all">
            <div className="p-2.5 sm:p-3 rounded-xl bg-[#DC2626] text-white shrink-0 shadow-xs">
              <CheckCircle2 className="w-5 sm:w-7 h-5 sm:h-7" />
            </div>
            <div>
              <h3 className="font-black !text-white text-sm sm:text-base mb-1">Satisfaction Re-Clean Guarantee</h3>
              <p className="text-slate-200 text-xs leading-relaxed">
                Not satisfied with any agreed area? We will re-clean it within 24 hours at zero extra charge.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 sm:gap-4 bg-white/5 p-4 sm:p-5 rounded-2xl border border-white/10 hover:border-white/20 transition-all">
            <div className="p-2.5 sm:p-3 rounded-xl bg-[#0F2557] text-white shrink-0 shadow-xs">
              <HeartHandshake className="w-5 sm:w-7 h-5 sm:h-7" />
            </div>
            <div>
              <h3 className="font-black !text-white text-sm sm:text-base mb-1">Eco-Friendly &amp; Non-Toxic</h3>
              <p className="text-slate-200 text-xs leading-relaxed">
                Biodegradable cleaning agents safe for kids, pets, and Colombo's coastal environment.
              </p>
            </div>
          </div>
        </div>

        {/* Main Footer Links Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 py-8 sm:py-12">
          {/* Brand & Context Column */}
          <div className="lg:col-span-2 space-y-4">
            <Logo variant="footer" showTagline />
            <p className="text-sm text-slate-300 max-w-sm leading-relaxed">
              Established in 1999. Target Environmental Services Company (Pvt) Ltd provides professional residential, corporate office, and institutional facility cleaning across Grandpass, Kotahena, Colombo 1–15, and nationwide.
            </p>

            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300 space-y-1.5 max-w-sm">
              <p className="leading-snug">
                <span className="text-[#FCA5A5] font-extrabold uppercase tracking-wider text-[10px] block mb-0.5">Vision:</span>
                <span className="italic text-slate-200 font-medium">&ldquo;A cleaner, healthier Sri Lanka, built on trust.&rdquo;</span>
              </p>
              <p className="leading-snug pt-1.5 border-t border-slate-800/80">
                <span className="text-[#86EFAC] font-extrabold uppercase tracking-wider text-[10px] block mb-0.5">Mission:</span>
                <span className="italic text-slate-200 font-medium">&ldquo;Reliable, eco-safe cleaning delivered by vetted professionals and guaranteed every time.&rdquo;</span>
              </p>
            </div>

            <div className="pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2">
                Direct Contact Channels
              </span>
              <ul className="space-y-2.5 text-xs text-slate-200">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#FCA5A5] shrink-0" />
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-slate-300">Phone:</span>
                    <a href="tel:+94114361614" className="text-white font-bold underline decoration-white/25 hover:text-[#FCA5A5] transition-colors">011 436 1614</a>
                    <span className="text-slate-600">/</span>
                    <a href="tel:+94114361615" className="text-white font-bold underline decoration-white/25 hover:text-[#FCA5A5] transition-colors">011 436 1615</a>
                  </div>
                </li>
                <li className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-[#86EFAC] shrink-0" />
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    WhatsApp: <strong className="text-white font-bold underline decoration-white/25 underline-offset-2">{SITE_CONFIG.contact.whatsappDisplay}</strong>
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#93C5FD] shrink-0" />
                  <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-white transition-colors">
                    Email: <strong className="text-white font-bold underline decoration-white/25 underline-offset-2">{SITE_CONFIG.contact.email}</strong>
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#FCA5A5] shrink-0 mt-0.5" />
                  <span>Address: <strong className="text-white font-bold">{SITE_CONFIG.contact.address}</strong></span>
                </li>
              </ul>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div>
            <h3 className="text-sm font-black !text-white uppercase tracking-wider mb-4 border-l-2 border-[#0F2557] pl-2.5">
              Explore Pages
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-300 font-medium">
              <li>
                <Link href="/" prefetch={true} className="hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/services" prefetch={true} className="hover:text-white transition-colors">Services Catalog</Link>
              </li>
              <li>
                <Link href="/pricing" prefetch={true} className="hover:text-white transition-colors">Packages &amp; Quotation</Link>
              </li>
              <li>
                <Link href="/clients" prefetch={true} className="hover:text-white transition-colors">Clients &amp; Results</Link>
              </li>
              <li>
                <Link href="/about" prefetch={true} className="hover:text-white transition-colors">About &amp; Leadership</Link>
              </li>
              <li>
                <Link href="/contact" prefetch={true} className="hover:text-white transition-colors">Contact &amp; Dispatch Desk</Link>
              </li>
              <li>
                <Link href="/privacy" prefetch={true} className="text-slate-300 hover:text-white transition-colors">Privacy Policy</Link>
              </li>
            </ul>
          </div>

          {/* All 8 Genuine Services */}
          <div>
            <h3 className="text-sm font-black !text-white uppercase tracking-wider mb-4 border-l-2 border-[#DC2626] pl-2.5">
              Our 8 Services
            </h3>
            <ul className="space-y-2 text-xs text-slate-300 font-medium">
              {SERVICES.map((srv) => (
                <li key={srv.id}>
                  <Link
                    href={`/services/${srv.id}`}
                    prefetch={true}
                    className="hover:text-white transition-colors line-clamp-1"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colombo Service Areas & Working Hours */}
          <div>
            <h3 className="text-sm font-black !text-white uppercase tracking-wider mb-4 border-l-2 border-[#0F2557] pl-2.5">
              Colombo Coverage
            </h3>
            <p className="text-xs text-slate-300 mb-3 leading-relaxed">
              Centrally dispatched from Grandpass (HQ Colombo 14), serving Kotahena, Pettah, Fort, Maradana, Kollupitiya, Cinnamon Gardens, Havelock Town, Wellawatte, Dehiwala, Mount Lavinia, and Nugegoda.
            </p>
            <div className="bg-white/5 p-3.5 rounded-xl border border-white/10 text-xs">
              <span className="text-white block mb-1 font-bold uppercase tracking-wider text-[11px]">
                Business Hours:
              </span>
              <p className="text-white font-bold">{SITE_CONFIG.contact.workingHours}</p>
              <div className="mt-2.5 pt-2.5 border-t border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-[#16A34A] font-semibold">● Operating Daily</span>
                <Link href="/contact" className="text-[#DC2626] hover:underline font-bold text-[11px]">
                  Book Shift
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Copyright with Creative Seynex Technology Signature */}
        <div className="pt-8 mt-4 border-t border-slate-800 text-xs text-slate-300 flex flex-col lg:flex-row items-center justify-between gap-5 md:pr-24">
          <p className="text-center lg:text-left text-slate-400 max-w-xl text-xs leading-relaxed">
            © {new Date().getFullYear()} Target Environmental Services Company (Pvt) Ltd. All rights reserved. Registered commercial &amp; residential facility contractor based in Grandpass, Colombo 14, Sri Lanka.
          </p>

          {/* Creative Interactive Developer Signature Badge */}
          <div className="flex items-center justify-center">
            <div className="relative group/dev inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 hover:bg-[#0d1d42] border border-cyan-500/25 hover:border-cyan-400/60 shadow-[0_0_15px_-3px_rgba(6,182,212,0.18)] hover:shadow-[0_0_22px_rgba(6,182,212,0.4)] transition-all duration-300 cursor-default select-none hover:-translate-y-0.5">
              {/* Active Pulse Glow Signal */}
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400 shadow-[0_0_8px_#22d3ee]"></span>
              </span>

              <span className="text-[11px] text-slate-400 font-medium tracking-wide">
                Developed by
              </span>

              <span className="text-[11px] font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-sky-400 group-hover/dev:from-white group-hover/dev:via-cyan-200 group-hover/dev:to-cyan-300 transition-all">
                Seynex Technology
              </span>

              <div className="w-4 h-4 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 group-hover/dev:text-cyan-300 group-hover/dev:scale-110 group-hover/dev:rotate-12 transition-all duration-300">
                <Code2 className="w-2.5 h-2.5" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs shrink-0">
            <Link href="/privacy" className="text-slate-300 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="text-slate-700">|</span>
            <Link href="/pricing" className="text-[#DC2626] hover:underline font-bold">
              Get a Free Quote
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
