import React from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import { Phone, Mail, MapPin, Clock, MessageSquare, ShieldCheck, HeartHandshake, CheckCircle2 } from "@/components/icons";
import { Code2 } from "lucide-react";
import { SITE_CONFIG, SERVICES, getWhatsAppUrl } from "@/lib/config";

export default function Footer() {
  const whatsappUrl = getWhatsAppUrl(
    "Hello Target Environmental Services! We would like to inquire about your cleaning services."
  );

  return (
    <footer className="bg-[#0B1B3D] text-slate-300 pt-10 sm:pt-16 pb-10 md:pb-12 border-t border-slate-800">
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
                Full insurance coverage and trained permanent staff across Colombo.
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 py-8 sm:py-12">
          {/* Brand & Highlighted Vision / Mission Column */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="footer" showTagline />
            <p className="text-sm text-slate-300 max-w-sm leading-relaxed">
              Established in 1999. Our 550+ permanent team maintains airports, hospitals, ministries, universities and private properties across Greater Colombo.
            </p>

            {/* Highlighted Vision & Mission */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-[#0F2557] to-[#0B1B3D] border border-white/25 shadow-md text-xs space-y-3 max-w-sm">
              <div className="border-l-2 border-[#FCA5A5] pl-3">
                <span className="text-[#FCA5A5] font-bold uppercase tracking-wider text-[11px] block mb-0.5">
                  Our Vision
                </span>
                <p className="text-white font-semibold leading-snug">
                  &ldquo;{SITE_CONFIG.vision}&rdquo;
                </p>
              </div>
              <div className="border-l-2 border-[#86EFAC] pl-3 pt-2 border-t border-white/10">
                <span className="text-[#86EFAC] font-bold uppercase tracking-wider text-[11px] block mb-0.5">
                  Our Mission
                </span>
                <p className="text-white font-semibold leading-snug">
                  &ldquo;{SITE_CONFIG.mission}&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Quick Nav Links (Explore Pages kept as is) */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold !text-white uppercase tracking-wider mb-4 border-l-2 border-[#0F2557] pl-2.5">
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
                <Link href="/faq" prefetch={true} className="hover:text-white transition-colors">FAQ</Link>
              </li>
              <li>
                <Link href="/privacy" prefetch={true} className="text-slate-300 hover:text-white transition-colors">Privacy Policy</Link>
              </li>
            </ul>
          </div>

          {/* Our Services (renamed from Our 8 Services) */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold !text-white uppercase tracking-wider mb-4 border-l-2 border-[#DC2626] pl-2.5">
              Our Services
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

          {/* Contact Our Team + Business Hours placed side by side */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-bold !text-white uppercase tracking-wider mb-4 border-l-2 border-[#0F2557] pl-2.5">
              Contact Our Team
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
              <ul className="space-y-2.5 text-xs text-slate-200">
                <li className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-[#FCA5A5] shrink-0 mt-0.5" />
                  <div className="flex items-center gap-1 flex-wrap">
                    <a href="tel:+94114361614" className="text-white font-semibold underline decoration-white/25 hover:text-[#FCA5A5] transition-colors">011 436 1614</a>
                    <span className="text-slate-600">/</span>
                    <a href="tel:+94114361615" className="text-white font-semibold underline decoration-white/25 hover:text-[#FCA5A5] transition-colors">011 436 1615</a>
                  </div>
                </li>
                <li className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-[#86EFAC] shrink-0" />
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    WhatsApp: <strong className="text-white font-semibold underline decoration-white/25 underline-offset-2">{SITE_CONFIG.contact.whatsappDisplay}</strong>
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#93C5FD] shrink-0" />
                  <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-white transition-colors">
                    <strong className="text-white font-semibold underline decoration-white/25 underline-offset-2">{SITE_CONFIG.contact.email}</strong>
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#FCA5A5] shrink-0 mt-0.5" />
                  <span>{SITE_CONFIG.contact.address}</span>
                </li>
              </ul>

              <div className="bg-white/5 p-3.5 rounded-xl border border-white/10 text-xs">
                <span className="text-white flex items-center gap-1.5 mb-1.5 font-bold uppercase tracking-wider text-[11px]">
                  <Clock className="w-3.5 h-3.5 text-[#86EFAC]" />
                  Business Hours
                </span>
                <p className="text-white font-semibold leading-relaxed">{SITE_CONFIG.contact.workingHours}</p>
                <div className="mt-2.5 pt-2.5 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] text-[#4ADE80] font-semibold">● Operating Daily</span>
                  <Link href="/contact#quote" className="text-[#FCA5A5] hover:text-white hover:underline font-bold text-[11px]">
                    Book Shift
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Copyright with Creative Seynex Technology Signature */}
        <div className="pt-8 mt-4 border-t border-slate-800 text-xs text-slate-300 flex flex-col lg:flex-row items-center justify-between gap-5 md:pr-24">
          <p className="text-center lg:text-left text-slate-400 max-w-xl text-xs leading-relaxed">
            © {new Date().getFullYear()} Target Environmental Services Company (Pvt) Ltd. All rights reserved. Registered commercial &amp; residential facility contractor based in Grandpass, Colombo 14, Sri Lanka.
          </p>

          {/* Understated Developer Credit */}
          <div className="flex items-center justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[11px] text-slate-300">
              <Code2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>
                Developed by <strong className="font-semibold text-white">Seynex Technology</strong>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs shrink-0">
            <Link href="/privacy" className="text-slate-300 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="text-slate-700">|</span>
            <Link href="/pricing" className="text-[#FCA5A5] hover:text-white hover:underline font-bold">
              Get a Free Quote
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
