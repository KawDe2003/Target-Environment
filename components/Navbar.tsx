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
  { name: "Pricing", href: "/pricing" },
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
      {/* Top Utility Bar in Deep Brand Navy */}
      <div className="bg-[#0F1E36] text-slate-300 text-xs py-2 px-4 border-b border-slate-800 hidden sm:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#D9252A]" />
              <span>Kotahena &amp; Colombo 1–15 Operations • HQ: No. 38, Jethawana Rd</span>
            </div>
            <div className="hidden lg:flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-[#60A5FA]" />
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
                <Phone className="w-3.5 h-3.5 text-[#D9252A]" />
                <span className="font-bold text-slate-100">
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
                className="flex items-center gap-1.5 text-[#22C55E] hover:text-[#4ADE80] font-semibold transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation with dynamic shrink on scroll */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled
            ? "bg-white/98 backdrop-blur-md shadow-md py-2.5 border-b border-slate-200"
            : "bg-white py-3.5 border-b border-slate-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo with non-collapsing lockup */}
          <Logo className="shrink-0" />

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
                      ? "text-[#D9252A] font-extrabold bg-[#F0F4FA]/80"
                      : "text-[#0F1E36] hover:text-[#D9252A] hover:bg-slate-50"
                  }`}
                >
                  <span>{link.name}</span>
                  {/* Active indicator bar */}
                  <span
                    className={`absolute bottom-0 left-3 right-3 h-0.5 bg-[#D9252A] transition-all duration-200 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    } origin-left`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Single Primary CTA Button */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl font-bold text-xs text-white bg-[#D9252A] hover:bg-[#B91C1C] shadow-sm hover:shadow transition-all duration-150 btn-pressable"
            >
              <span>Get Free Quote</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Link>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/contact"
              className="sm:hidden px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-[#D9252A] hover:bg-[#B91C1C] shadow-2xs active:scale-95"
            >
              Quote
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#0F1E36] hover:text-[#1B3B8B] hover:bg-[#F0F4FA] focus:outline-none focus:ring-2 focus:ring-[#1B3B8B] btn-pressable active:scale-95 transition-all duration-150"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-full bg-white border-b border-slate-200 shadow-2xl animate-fade-in-down max-h-[85vh] overflow-y-auto">
            <div className="px-5 pt-3 pb-8 space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      isActive
                        ? "text-[#D9252A] bg-[#F0F4FA] font-bold border-l-4 border-[#D9252A]"
                        : "text-[#0F1E36] hover:text-[#D9252A] hover:bg-slate-50"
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
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-white bg-[#D9252A] hover:bg-[#B91C1C] shadow-sm text-center text-sm"
                >
                  <span>Request a Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  {hasPhone && (
                    <a
                      href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
                      className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl font-bold text-xs text-[#0F1E36] bg-slate-100 hover:bg-slate-200 text-center"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#D9252A]" />
                      <span>Call Office</span>
                    </a>
                  )}

                  {hasWa && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl font-bold text-xs text-white bg-[#22C55E] hover:bg-[#16A34A] text-center"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-white" />
                      <span>WhatsApp</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
