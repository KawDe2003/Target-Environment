"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import { Phone, MessageSquare, Menu, X, ArrowRight, ShieldCheck, MapPin, Clock } from "@/components/icons";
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
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on page transition
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const cleanWaNumber = SITE_CONFIG.contact.whatsappNumber.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
    "Hello Target Environment Services! I would like to inquire about your cleaning services in Colombo."
  )}`;

  return (
    <>
      {/* Top Utility Bar (Desktop & Tablet) */}
      <div className="bg-[#0F172A] text-slate-300 text-xs py-2 px-4 border-b border-slate-800 hidden sm:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#22C55E]" />
              <span>Serving Kotahena, Colombo 1–15 & Suburbs</span>
            </div>
            <div className="hidden lg:flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-[#0D9488]" />
              <span>Mon – Sun: 7:30 AM – 7:30 PM</span>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
              title="Call Target Environment Services"
            >
              <Phone className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span className="font-semibold text-slate-200">{SITE_CONFIG.contact.phoneDisplay}</span>
            </a>
            <span className="text-slate-600">|</span>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#22C55E] hover:text-emerald-400 font-medium transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Quick Chat</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md py-2.5 border-b border-slate-100"
            : "bg-white py-3.5 border-b border-slate-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Logo />

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#0D9488] bg-teal-50/80 font-semibold"
                      : "text-slate-700 hover:text-[#0D9488] hover:bg-slate-50"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Header Action CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
              className="p-2 rounded-lg text-slate-700 hover:text-[#0D9488] hover:bg-teal-50 transition-colors flex items-center gap-2 text-sm font-semibold"
              aria-label="Call cleaning team"
            >
              <div className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center text-[#0D9488]">
                <Phone className="w-4 h-4" />
              </div>
              <span className="text-xs text-slate-500 block text-left">
                Direct Call
                <strong className="block text-slate-800 text-xs truncate max-w-[120px]">
                  {SITE_CONFIG.contact.phoneDisplay}
                </strong>
              </span>
            </a>

            <Link
              href="/pricing"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl font-semibold text-sm text-slate-900 bg-[#F59E0B] hover:bg-[#D97706] shadow-sm hover:shadow transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/pricing"
              className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-900 bg-[#F59E0B] hover:bg-[#D97706]"
            >
              Quote
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:text-[#0D9488] hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 shadow-xl animate-in slide-in-from-top-2 duration-200">
            <div className="px-4 pt-3 pb-6 space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-3 py-2.5 rounded-lg text-base font-medium ${
                      isActive
                        ? "text-[#0D9488] bg-teal-50 font-bold"
                        : "text-slate-700 hover:text-[#0D9488] hover:bg-slate-50"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              <div className="pt-4 border-t border-slate-100 mt-3 space-y-2">
                <Link
                  href="/pricing"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-slate-900 bg-[#F59E0B] hover:bg-[#D97706] shadow-sm text-center"
                >
                  <span>Request a Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] text-center"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 text-center text-sm"
                >
                  <Phone className="w-4 h-4 text-[#F59E0B]" />
                  <span>Call: {SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
