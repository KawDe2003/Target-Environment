"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import { Phone, MessageSquare, Menu, X, ArrowRight, MapPin, Clock, ChevronRight } from "@/components/icons";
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

  // Lock body scroll when mobile menu is open to prevent background bleed-through
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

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
              <span>Est. 1999 • Grandpass &amp; Colombo 1–15 Operations • HQ: No. 38, Jethawana Rd, Colombo 14</span>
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

          {/* Mobile Right Action: Clean Menu Toggle (Single Touch Target) */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-10 h-10 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[#0F2557] flex items-center justify-center active:scale-95 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#0F2557]"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#0F2557]" /> : <Menu className="w-5 h-5 text-[#0F2557]" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer: Solid Full-Viewport Modal (Rendered outside <header> to prevent backdrop-filter containing block trap) */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-white flex flex-col justify-between animate-fade-in"
          style={{ height: "100dvh", minHeight: "-webkit-fill-available" }}
        >
          {/* Top Bar inside Drawer: Logo + Close Button */}
          <div className="flex items-center justify-between px-4 sm:px-6 h-14 border-b border-slate-200 bg-white shrink-0 shadow-2xs">
            <Logo className="shrink-0" compactOnMobile={true} />
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0F2557] flex items-center justify-center active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-[#0F2557]"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5 text-[#0F2557]" />
            </button>
          </div>

          {/* Navigation Links and Actions Body */}
          <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col justify-between">
            <nav className="space-y-1.5" aria-label="Mobile Drawer Navigation">
              <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 block px-3 mb-2">
                Navigation Menu
              </span>
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-bold transition-colors active:scale-98 ${
                      isActive
                        ? "text-[#DC2626] bg-[#F8FAFC] font-black border-l-4 border-[#DC2626]"
                        : "text-[#0F2557] hover:text-[#DC2626] hover:bg-slate-50"
                    }`}
                  >
                    <span>{link.name}</span>
                    <ChevronRight className={`w-4 h-4 ${isActive ? "text-[#DC2626]" : "text-slate-400"}`} />
                  </Link>
                );
              })}
            </nav>

            {/* Bottom Actions: High-Impact Quote CTA & Direct Call/WhatsApp Buttons */}
            <div className="pt-5 border-t border-slate-100 mt-6 space-y-3 pb-8">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-md text-center text-sm active:scale-95 btn-pressable btn-shine"
              >
                <span>Request a Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {/* Direct Hotlines Strip */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                {hasPhone && (
                  <a
                    href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-[#0F2557] hover:bg-slate-100 active:scale-95 transition-all"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#DC2626]" />
                    <span>011 436 1614</span>
                  </a>
                )}

                {hasWa && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-[#16A34A] hover:bg-emerald-100 active:scale-95 transition-all"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
