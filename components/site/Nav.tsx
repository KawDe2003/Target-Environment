"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X, Phone, MessageSquare, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { EASE_EXPO, DURATION, STAGGER } from "@/lib/motion";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Packages" },
  { href: "/clients", label: "Clients" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const cleanWa = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    "Hello Target Environmental Services, I would like to request a cleaning quotation."
  )}`;

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "bg-[#0B1B3D] text-white border-[#0B1B3D]"
          : "bg-white/95 backdrop-blur-md text-ink border-slate-200"
      }`}
    >
      {/* Top Utility Strip (Desktop) */}
      <div className="hidden md:block bg-teal text-white/90 text-xs py-2 border-b border-teal-dark">
        <div className="container-x flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 whitespace-nowrap">
            <span>Est. {SITE_CONFIG.establishedYear} &middot; {SITE_CONFIG.contact.address}</span>
            <span className="hidden lg:inline text-white/40">|</span>
            <span className="hidden lg:inline">{SITE_CONFIG.contact.workingHours}</span>
          </div>

          <div className="flex items-center gap-4 whitespace-nowrap shrink-0">
            <a
              href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-gold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{SITE_CONFIG.contact.phoneDisplay}</span>
            </a>
            <span className="text-white/40">/</span>
            <a
              href={`tel:${SITE_CONFIG.contact.phoneSecondaryRaw}`}
              className="font-semibold text-white hover:text-gold transition-colors"
            >
              011 436 1615
            </a>
            <span className="text-white/40">|</span>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-mint hover:text-gold transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="container-x h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0"
          aria-label={`${SITE_CONFIG.name} Home`}
        >
          <Image
            src="/images/logo.png"
            alt={SITE_CONFIG.name}
            width={36}
            height={36}
            className="w-9 h-9 object-contain"
            priority
          />
          <div className="leading-tight">
            <span
              className={`font-heading font-bold text-base block transition-colors duration-300 ${
                scrolled ? "text-white" : "text-ink"
              }`}
            >
              Target Environmental
            </span>
            <span
              className={`text-[11px] hidden sm:block transition-colors duration-300 ${
                scrolled ? "text-white/75" : "text-ink-muted"
              }`}
            >
              Services Company (Pvt) Ltd
            </span>
          </div>
        </Link>

        {/* Desktop Links with gliding layoutId active underline */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                  scrolled
                    ? isActive
                      ? "text-white font-semibold"
                      : "text-white/80 hover:text-white"
                    : isActive
                    ? "text-teal font-semibold"
                    : "text-ink hover:text-teal"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: DURATION.ui, ease: EASE_EXPO }
                    }
                    className="absolute inset-x-3 bottom-0.5 h-0.5 bg-[#DC2626]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Primary CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link href="/contact#quote" className="btn-gold">
            <span>Request a quote</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2">
          <a
            href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
            className={`w-11 h-11 rounded-lg border flex items-center justify-center transition-colors ${
              scrolled
                ? "border-white/20 text-white hover:bg-white/10"
                : "border-slate-200 text-teal hover:bg-mint"
            }`}
            aria-label={`Call ${SITE_CONFIG.contact.phoneDisplay}`}
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`w-11 h-11 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
              scrolled
                ? "border-white/20 text-white hover:bg-white/10"
                : "border-slate-200 text-ink hover:bg-mint"
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Full-Height Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Mobile Navigation"
            initial={prefersReducedMotion ? undefined : { opacity: 0, x: "100%" }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, x: "100%" }}
            transition={{ duration: DURATION.ui, ease: EASE_EXPO }}
            className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-50 bg-white text-ink px-5 py-6 overflow-y-auto flex flex-col justify-between border-t border-slate-200"
          >
            <div className="space-y-1">
              {NAV_LINKS.map((link, idx) => {
                const isActive =
                  link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                    animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                    transition={{
                      duration: DURATION.ui,
                      delay: prefersReducedMotion ? 0 : idx * STAGGER.mobileLink,
                      ease: EASE_EXPO,
                    }}
                  >
                    <Link
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`block px-4 py-3.5 rounded-lg text-base font-medium transition-colors ${
                        isActive
                          ? "bg-mint text-teal font-semibold border-l-4 border-[#DC2626]"
                          : "text-ink hover:bg-mint/50"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-4 mt-4 border-t border-slate-200 flex flex-col gap-2.5">
              <Link href="/contact#quote" className="btn-gold w-full">
                <span>Request a quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost w-full"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
