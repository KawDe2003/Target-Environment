"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import { Phone, MessageSquare, Menu, X, ArrowRight, MapPin, Clock } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

// Condensed, clean primary routes that work identically on every page
const NAV_LINKS = [
  { name: "Services", href: "/services" },
  { name: "Packages & Quote", href: "/pricing" },
  { name: "Clients & Results", href: "/clients" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const whatsappUrl = hasWa
    ? `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
        "Hello Target Environmental Services! I would like to inquire about your cleaning services in Colombo."
      )}`
    : "/contact";

  const hasPhone = Boolean(SITE_CONFIG.contact.phoneRaw && SITE_CONFIG.contact.phoneRaw.length > 5);

  return (
    <>
      {/* Top Utility Bar in Deep Brand Navy — hidden on mobile */}
      <div className="bg-[#0B1B3D] text-slate-300 text-xs py-2 px-4 border-b border-slate-800 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-slate-200">
              <MapPin className="w-3.5 h-3.5 text-[#FCA5A5]" />
              <span>Kotahena &amp; Colombo 1–15 Operations • HQ: No. 38, Jethawana Rd</span>
            </div>
            <div className="hidden lg:flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-[#93C5FD]" />
              <span>Daily Shifts: 7:30 AM – 7:30 PM</span>
            </div>
          </div>

          <div className="flex items-center gap-5">
            {hasPhone && (
              <a
                href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
                className="flex items-center gap-1.5 hover:text-white transition-colors"
                title="Call Target Environmental Services Hotline"
              >
                <Phone className="w-3.5 h-3.5 text-[#FCA5A5]" />
                <span className="font-bold text-white">
                  {SITE_CONFIG.contact.phoneDisplay}
                </span>
              </a>
            )}

            <span className="text-slate-600">|</span>

            {hasWa && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[#86EFAC] hover:text-white font-semibold transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#86EFAC]" />
                <span>WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation: 56px sleek mobile header, responsive shrink on scroll */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md py-2 md:py-2.5 border-b border-slate-200"
            : "bg-white/98 backdrop-blur-sm py-2.5 md:py-3.5 border-b border-slate-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4 h-12 md:h-auto">
          {/* Logo with compact mobile option */}
          <Logo className="shrink-0" compactOnMobile={true} />

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 group ${
                    isActive
                      ? "text-[#DC2626] font-extrabold bg-[#F8FAFC]"
                      : "text-[#0F2557] hover:text-[#DC2626] hover:bg-slate-50"
                  }`}
                >
                  <span>{link.name}</span>
                  {/* Active indicator bar */}
                  <span
                    className={`absolute bottom-0 left-3 right-3 h-0.5 bg-[#DC2626] transition-all duration-200 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    } origin-left`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop Primary CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl font-bold text-xs text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-sm hover:shadow transition-all duration-150 btn-pressable btn-shine active:scale-95 group"
            >
              <span>Get Free Quote</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile Right Action Strip: Call + WhatsApp + Menu Toggle (40px x 40px touch targets) */}
          <div className="flex lg:hidden items-center gap-1.5 sm:gap-2">
            {hasPhone && (
              <a
                href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
                className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200/90 text-[#0F2557] flex items-center justify-center shadow-2xs active:scale-95 transition-transform"
                title="Call Target Environmental Services Hotline"
                aria-label="Call Hotline"
              >
                <Phone className="w-4 h-4 text-[#DC2626]" />
              </a>
            )}

            {hasWa && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white flex items-center justify-center shadow-xs active:scale-95 transition-transform"
                title="Chat on WhatsApp"
                aria-label="Chat on WhatsApp"
              >
                <MessageSquare className="w-4 h-4 text-white" />
              </a>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-10 h-10 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[#0F2557] flex items-center justify-center active:scale-95 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#0F2557]"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <>
            <div
              className="lg:hidden fixed inset-0 top-[56px] bg-[#0B1B3D]/50 backdrop-blur-xs z-30"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <div className="lg:hidden fixed inset-x-0 top-full bg-white border-b border-slate-200 shadow-2xl animate-fade-in-down max-h-[85vh] overflow-y-auto z-40">
              <div className="px-5 pt-3 pb-8 space-y-1">
                {NAV_LINKS.map((link) => {
                  const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block px-3.5 py-3 rounded-xl text-base font-semibold transition-colors active:scale-98 ${
                        isActive
                          ? "text-[#DC2626] bg-[#F8FAFC] font-bold border-l-4 border-[#DC2626]"
                          : "text-[#0F2557] hover:text-[#DC2626] hover:bg-slate-50"
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}

                <div className="pt-4 border-t border-slate-100 mt-3 space-y-2.5">
                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-sm text-center text-sm active:scale-98"
                  >
                    <span>Request a Free Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {hasPhone && (
                      <a
                        href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
                        className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl font-bold text-xs text-[#0F2557] bg-slate-100 hover:bg-slate-200 text-center active:scale-95"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#DC2626]" />
                        <span>Call Office</span>
                      </a>
                    )}

                    {hasWa && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl font-bold text-xs text-white bg-[#16A34A] hover:bg-[#15803D] text-center active:scale-95"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-white" />
                        <span>WhatsApp</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </header>
    </>
  );
}
