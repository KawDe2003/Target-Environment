"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import { Phone, MessageSquare, Menu, X, ArrowRight, MapPin, Clock } from "@/components/icons";
import { SITE_CONFIG } from "@/lib/config";

const NAV_LINKS = [
  { name: "Services", href: "/#services", targetId: "services" },
  { name: "Clients", href: "/#clients", targetId: "clients" },
  { name: "About", href: "/#about", targetId: "about" },
  { name: "Why Us", href: "/#why-choose-us", targetId: "why-choose-us" },
  { name: "Transformations", href: "/#transformations", targetId: "transformations" },
  { name: "Pricing", href: "/#pricing", targetId: "pricing" },
  { name: "FAQ", href: "/#faq", targetId: "faq" },
  { name: "Contact", href: "/#contact", targetId: "contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("services");
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  // Handle scroll state & active section tracking (ScrollSpy)
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      if (!isHomePage) return;

      const sectionIds = NAV_LINKS.map((link) => link.targetId);
      const scrollPosition = window.scrollY + 140;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    if (isHomePage) {
      const el = document.getElementById(targetId);
      if (el) {
        e.preventDefault();
        setMobileMenuOpen(false);
        el.scrollIntoView({ behavior: "smooth" });
        setActiveSection(targetId);
        window.history.pushState(null, "", `#${targetId}`);
      }
    }
  };

  const hasWa = Boolean(SITE_CONFIG.contact.whatsappNumber && SITE_CONFIG.contact.whatsappNumber.length > 5);
  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const whatsappUrl = hasWa
    ? `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
        "Hello Target Environment Services! I would like to inquire about your cleaning services in Colombo."
      )}`
    : "/#contact";

  const hasPhone = Boolean(SITE_CONFIG.contact.phoneRaw && SITE_CONFIG.contact.phoneRaw.length > 5);

  return (
    <>
      {/* Top Utility Bar (Desktop & Tablet) in Deep Brand Navy */}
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
            {hasPhone ? (
              <a
                href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
                className="flex items-center gap-1.5 hover:text-white transition-colors"
                title="Call Target Environment Services Hotline"
              >
                <Phone className="w-3.5 h-3.5 text-[#D9252A]" />
                <span className="font-bold text-slate-100">
                  {SITE_CONFIG.contact.phoneDisplay}
                </span>
              </a>
            ) : (
              <span className="flex items-center gap-1.5 text-slate-400">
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
                className="flex items-center gap-1.5 text-[#22C55E] hover:text-[#4ADE80] font-semibold transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}</span>
              </a>
            ) : (
              <Link
                href="/#contact"
                className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#22C55E]" />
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
            ? "bg-white/95 backdrop-blur-md shadow-sm py-2.5 border-b border-slate-200"
            : "bg-white py-3.5 border-b border-slate-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo never collapses */}
          <Logo className="shrink-0" />

          {/* Desktop Navigation Links (Single Page Smooth Scroll) */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-1.5" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = isHomePage ? activeSection === link.targetId : false;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.targetId)}
                  className={`px-3 py-1.5 rounded-full text-xs lg:text-sm font-semibold transition-all duration-150 cursor-pointer ${
                    isActive
                      ? "text-[#1B3B8B] bg-[#F0F4FA] font-bold shadow-xs scale-102"
                      : "text-[#0F1E36] hover:text-[#1B3B8B] hover:bg-[#F0F4FA]/70"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Header Action CTAs (Red Brand Accent #D9252A) */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="inline-flex items-center justify-center px-4 py-2 rounded-xl font-extrabold text-xs text-white bg-[#D9252A] hover:bg-[#B91C1C] shadow-sm hover:shadow transition-all duration-150 btn-pressable"
            >
              <span>Get Free Quote</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Link>
          </div>

          {/* Mobile Buttons */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-[#D9252A] hover:bg-[#B91C1C] btn-pressable active:scale-95 shadow-xs"
            >
              Quote
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#0F1E36] hover:text-[#1B3B8B] hover:bg-[#F0F4FA] focus:outline-none focus:ring-2 focus:ring-[#1B3B8B] btn-pressable active:scale-95 transition-all duration-150"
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
                const isActive = isHomePage && activeSection === link.targetId;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      handleNavClick(e, link.targetId);
                      setMobileMenuOpen(false);
                    }}
                    className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? "text-[#1B3B8B] bg-[#F0F4FA] font-bold"
                        : "text-[#0F1E36] hover:text-[#1B3B8B] hover:bg-slate-50"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              <div className="pt-4 border-t border-slate-100 mt-3 space-y-2.5">
                <Link
                  href="/#contact"
                  onClick={(e) => {
                    handleNavClick(e, "contact");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-white bg-[#D9252A] hover:bg-[#B91C1C] shadow-sm text-center text-sm"
                >
                  <span>Request a Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {hasWa ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-semibold text-white bg-[#1B3B8B] hover:bg-[#142C69] text-center text-xs"
                  >
                    <MessageSquare className="w-4 h-4 text-[#22C55E]" />
                    <span>WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}</span>
                  </a>
                ) : (
                  <Link
                    href="/#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-semibold text-[#1B3B8B] bg-[#F0F4FA] text-center text-xs"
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
