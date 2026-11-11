"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import { Phone, MessageSquare, Menu, X, ArrowRight, MapPin, Clock } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Gallery", href: "/gallery" },
  { name: "Reviews", href: "/testimonials" },
  { name: "Pricing", href: "/pricing" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const whatsappUrl = hasWa
    ? `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
        "Hello Target Environment Services! I would like to inquire about your cleaning services in Colombo."
      )}`
    : "/contact";

  const hasPhone = Boolean(SITE_CONFIG.contact.phoneRaw && SITE_CONFIG.contact.phoneRaw.length > 5);

  return (
    <>
      {/* Top Utility Bar (Desktop & Tablet) */}
      <div className="bg-[#1C2B2A] text-slate-300 text-xs py-2 px-4 border-b border-slate-800/80 hidden sm:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#3E8E5A]" />
              <span>Kotahena &amp; Colombo 1–15 Coverage</span>
            </div>
            <div className="hidden lg:flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-[#0B5351]" />
              <span>Mon – Sun: 7:30 AM – 7:30 PM</span>
            </div>
          </div>

          <div className="flex items-center gap-5">
            {hasPhone ? (
              <a
                href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
                className="flex items-center gap-1.5 hover:text-white transition-colors"
                title="Call Target Environment Services"
              >
                <Phone className="w-3.5 h-3.5 text-[#F2A341]" />
                <span className="font-semibold text-slate-200">{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
            ) : (
              <span className="flex items-center gap-1.5 text-slate-400" title="Contact number not yet added">
                <Phone className="w-3.5 h-3.5 text-slate-500" />
                <span>{SITE_CONFIG.contact.phoneDisplay}</span>
              </span>
            )}

            <span className="text-slate-600">|</span>

            {hasWa ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[#3E8E5A] hover:text-[#52B69A] font-medium transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp Quick Chat</span>
              </a>
            ) : (
              <Link
                href="/contact"
                className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#3E8E5A]" />
                <span>Contact Online</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm py-2.5 border-b border-slate-100"
            : "bg-white py-3.5 border-b border-slate-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Logo />

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-1.5" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-full text-xs lg:text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? "text-[#0B5351] bg-[#EAF6F2] font-semibold shadow-xs"
                      : "text-[#1C2B2A] hover:text-[#0B5351] hover:bg-[#EAF6F2]/50"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Header Action CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center px-4 py-2 rounded-xl font-bold text-xs text-[#1C2B2A] bg-[#F2A341] hover:bg-[#D98C2E] shadow-sm hover:shadow transition-all duration-150 btn-pressable"
            >
              <span>Get Free Quote</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/pricing"
              className="px-3 py-1.5 rounded-lg text-xs font-bold text-[#1C2B2A] bg-[#F2A341] hover:bg-[#D98C2E] btn-pressable active:scale-95 shadow-xs"
            >
              Quote
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#1C2B2A] hover:text-[#0B5351] hover:bg-[#EAF6F2] focus:outline-none focus:ring-2 focus:ring-[#0B5351] btn-pressable active:scale-95 transition-all duration-150"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer with Overlay */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-x-0 top-[57px] bg-white border-b border-slate-200 shadow-2xl animate-fade-in-down max-h-[85vh] overflow-y-auto">
            <div className="px-5 pt-3 pb-8 space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? "text-[#0B5351] bg-[#EAF6F2] font-bold"
                        : "text-[#1C2B2A] hover:text-[#0B5351] hover:bg-slate-50"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              <div className="pt-4 border-t border-slate-100 mt-3 space-y-2.5">
                <Link
                  href="/pricing"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-[#1C2B2A] bg-[#F2A341] hover:bg-[#D98C2E] shadow-sm text-center text-sm"
                >
                  <span>Request a Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {hasWa ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-semibold text-white bg-[#0B5351] hover:bg-[#083E3D] text-center text-xs"
                  >
                    <MessageSquare className="w-4 h-4 text-[#3E8E5A]" />
                    <span>Chat on WhatsApp</span>
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-semibold text-[#0B5351] bg-[#EAF6F2] text-center text-xs"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Contact Us</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
