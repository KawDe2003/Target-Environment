"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import {
  Phone,
  MessageSquare,
  Menu,
  X,
  ArrowRight,
  MapPin,
  Clock,
  ChevronDown,
  ChevronRight,
  Sparkles,
  Building,
  Home as HomeIcon,
  CheckCircle2,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

// Structured Service Navigation
const RESIDENTIAL_SERVICES = [
  {
    name: "House & Residential Cleaning",
    href: "/services/residential-cleaning",
    desc: "Routine, bi-weekly and monthly domestic care",
  },
  {
    name: "Deep Cleaning Service",
    href: "/services/deep-cleaning",
    desc: "Intensive sanitization of kitchens, bathrooms & living areas",
  },
  {
    name: "Move-In / Move-Out Cleaning",
    href: "/services/move-in-move-out-cleaning",
    desc: "Turn-key handover cleaning for tenants, owners & agents",
  },
  {
    name: "Carpet & Upholstery Cleaning",
    href: "/services/carpet-upholstery-cleaning",
    desc: "Industrial hot-water extraction & allergen removal",
  },
];

const COMMERCIAL_SERVICES = [
  {
    name: "Office & Commercial Cleaning",
    href: "/services/office-commercial-cleaning",
    desc: "Daily janitorial and corporate facility maintenance",
  },
  {
    name: "Post-Construction Cleaning",
    href: "/services/post-construction-cleaning",
    desc: "Debris, paint splatter & fine dust architectural cleanup",
  },
  {
    name: "Disinfection & Sanitization",
    href: "/services/disinfection-sanitization",
    desc: "Hospital-grade ULV fogging & high-touch sanitizing",
  },
  {
    name: "Window & Glass Cleaning",
    href: "/services/window-glass-cleaning",
    desc: "Streak-free interior/exterior glass & partition detailing",
  },
];

// Structured Area Coverage Navigation
const COVERAGE_AREAS = [
  {
    name: "Colombo 1–8 (Commercial Core)",
    href: "/areas/colombo-1-8",
    desc: "Fort, Slave Island, Kollupitiya, Bambalapitiya, Havelock & Colombo 7",
    tag: "15–20 Min Dispatch",
  },
  {
    name: "Colombo 9–15 (HQ & North Hub)",
    href: "/areas/colombo-9-15",
    desc: "Grandpass HQ, Kotahena, Maradana, Dematagoda, Mutwal & Colombo 14",
    tag: "Immediate HQ Base",
  },
  {
    name: "Western Province Suburbs",
    href: "/areas/western-province-suburbs",
    desc: "Dehiwala, Mount Lavinia, Nugegoda, Rajagiriya, Kotte & Battaramulla",
    tag: "Daily Route Vans",
  },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [areasDropdownOpen, setAreasDropdownOpen] = useState(false);

  // Mobile Accordion States
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const [mobileAreasOpen, setMobileAreasOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const servicesDropdownRef = useRef<HTMLDivElement>(null);
  const areasDropdownRef = useRef<HTMLDivElement>(null);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setAreasDropdownOpen(false);
  }, [pathname]);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdowns on outside click or Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesDropdownOpen(false);
        setAreasDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        servicesDropdownRef.current &&
        !servicesDropdownRef.current.contains(e.target as Node)
      ) {
        setServicesDropdownOpen(false);
      }
      if (
        areasDropdownRef.current &&
        !areasDropdownRef.current.contains(e.target as Node)
      ) {
        setAreasDropdownOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Lock body scroll when mobile menu is open to prevent background bleed-through
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
    "Hello Target Environmental Services! I would like to inquire about your cleaning services in Colombo."
  )}`;

  const isServicesActive = pathname.startsWith("/services");
  const isAreasActive = pathname.startsWith("/areas");

  return (
    <>
      {/* Top Utility Bar in Deep Brand Navy — hidden on mobile */}
      <div className="bg-[#0B1B3D] text-slate-300 text-xs py-2 px-4 border-b border-slate-800 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-slate-200">
              <MapPin className="w-3.5 h-3.5 text-[#FCA5A5] shrink-0" />
              <span>Est. 1999 • Grandpass &amp; Colombo 1–15 Operations • HQ: No. 38, Jethawana Rd, Colombo 14</span>
            </div>
            <div className="hidden lg:flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-[#93C5FD] shrink-0" />
              <span>Daily Shifts: 7:30 AM – 7:30 PM (24/7 Facility Contracts)</span>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
              title="Call Target Environmental Services Hotline"
            >
              <Phone className="w-3.5 h-3.5 text-[#FCA5A5] shrink-0" />
              <span className="font-bold text-white">
                {SITE_CONFIG.contact.phoneDisplay}
              </span>
            </a>

            <span className="text-slate-600">|</span>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#86EFAC] hover:text-white font-semibold transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#86EFAC] shrink-0" />
              <span>WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled
            ? "bg-white/98 backdrop-blur-md shadow-md py-2 md:py-2.5 border-b border-slate-200"
            : "bg-white/95 backdrop-blur-sm py-2.5 md:py-3.5 border-b border-slate-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4 h-12 md:h-auto">
          {/* Logo with compact mobile option */}
          <Logo className="shrink-0" compactOnMobile={true} />

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
            {/* 1. Home */}
            <Link
              href="/"
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 ${
                pathname === "/"
                  ? "text-[#DC2626] font-extrabold bg-[#F8FAFC]"
                  : "text-[#0F2557] hover:text-[#DC2626] hover:bg-slate-50"
              }`}
            >
              Home
            </Link>

            {/* 2. Services Mega-Menu Dropdown */}
            <div
              ref={servicesDropdownRef}
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                aria-expanded={servicesDropdownOpen}
                aria-haspopup="true"
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 ${
                  isServicesActive
                    ? "text-[#DC2626] font-extrabold bg-[#F8FAFC]"
                    : "text-[#0F2557] hover:text-[#DC2626] hover:bg-slate-50"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesDropdownOpen ? "rotate-180 text-[#DC2626]" : "text-slate-400"
                  }`}
                />
              </button>

              {/* Mega-Menu Container */}
              {servicesDropdownOpen && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 w-[720px] bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 z-50 animate-fade-in-down"
                  role="menu"
                  aria-label="Services Mega-Menu"
                >
                  <div className="grid grid-cols-2 gap-8">
                    {/* Residential Services Column */}
                    <div>
                      <div className="flex items-center gap-2 pb-3 mb-3 border-b border-slate-100">
                        <div className="w-7 h-7 rounded-lg bg-red-50 text-[#DC2626] flex items-center justify-center">
                          <HomeIcon className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs font-black uppercase tracking-wider text-[#0F2557]">
                            Residential Cleaning
                          </h4>
                          <p className="text-[11px] text-slate-500">Homes, apartments &amp; residencies</p>
                        </div>
                      </div>

                      <div className="space-y-1">
                        {RESIDENTIAL_SERVICES.map((s) => (
                          <Link
                            key={s.href}
                            href={s.href}
                            onClick={() => setServicesDropdownOpen(false)}
                            className="block p-2 rounded-xl hover:bg-slate-50 transition-colors group"
                            role="menuitem"
                          >
                            <span className="text-xs font-bold text-[#0B1B3D] group-hover:text-[#DC2626] flex items-center justify-between">
                              <span>{s.name}</span>
                              <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#DC2626] transition-transform group-hover:translate-x-0.5" />
                            </span>
                            <span className="text-[11px] text-slate-500 block leading-tight mt-0.5">
                              {s.desc}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Commercial Services Column */}
                    <div>
                      <div className="flex items-center gap-2 pb-3 mb-3 border-b border-slate-100">
                        <div className="w-7 h-7 rounded-lg bg-blue-50 text-[#0F2557] flex items-center justify-center">
                          <Building className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs font-black uppercase tracking-wider text-[#0F2557]">
                            Commercial &amp; Institutional
                          </h4>
                          <p className="text-[11px] text-slate-500">Corporate, healthcare &amp; state sites</p>
                        </div>
                      </div>

                      <div className="space-y-1">
                        {COMMERCIAL_SERVICES.map((s) => (
                          <Link
                            key={s.href}
                            href={s.href}
                            onClick={() => setServicesDropdownOpen(false)}
                            className="block p-2 rounded-xl hover:bg-slate-50 transition-colors group"
                            role="menuitem"
                          >
                            <span className="text-xs font-bold text-[#0B1B3D] group-hover:text-[#DC2626] flex items-center justify-between">
                              <span>{s.name}</span>
                              <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#DC2626] transition-transform group-hover:translate-x-0.5" />
                            </span>
                            <span className="text-[11px] text-slate-500 block leading-tight mt-0.5">
                              {s.desc}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Mega-Menu Footer Link */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between bg-slate-50 -mx-6 -mb-6 p-4 rounded-b-2xl">
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                      <span>550+ Permanent Staff • 100% Eco-Safe Bio Detergents</span>
                    </div>
                    <Link
                      href="/services"
                      onClick={() => setServicesDropdownOpen(false)}
                      className="text-xs font-extrabold text-[#DC2626] hover:text-[#B91C1C] flex items-center gap-1 group"
                    >
                      <span>Explore All 8 Services Hub</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* 3. Service Areas Dropdown */}
            <div
              ref={areasDropdownRef}
              className="relative"
              onMouseEnter={() => setAreasDropdownOpen(true)}
              onMouseLeave={() => setAreasDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setAreasDropdownOpen(!areasDropdownOpen)}
                aria-expanded={areasDropdownOpen}
                aria-haspopup="true"
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 ${
                  isAreasActive
                    ? "text-[#DC2626] font-extrabold bg-[#F8FAFC]"
                    : "text-[#0F2557] hover:text-[#DC2626] hover:bg-slate-50"
                }`}
              >
                <span>Service Areas</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    areasDropdownOpen ? "rotate-180 text-[#DC2626]" : "text-slate-400"
                  }`}
                />
              </button>

              {areasDropdownOpen && (
                <div
                  className="absolute top-full left-0 w-[380px] bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 z-50 animate-fade-in-down"
                  role="menu"
                  aria-label="Coverage Areas Dropdown"
                >
                  <div className="space-y-1.5">
                    {COVERAGE_AREAS.map((area) => (
                      <Link
                        key={area.href}
                        href={area.href}
                        onClick={() => setAreasDropdownOpen(false)}
                        className="block p-3 rounded-xl hover:bg-slate-50 transition-colors group"
                        role="menuitem"
                      >
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="text-xs font-bold text-[#0B1B3D] group-hover:text-[#DC2626]">
                            {area.name}
                          </span>
                          <span className="text-[10px] font-bold text-[#16A34A] bg-emerald-50 px-2 py-0.5 rounded-full">
                            {area.tag}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-tight">
                          {area.desc}
                        </p>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      href="/areas"
                      onClick={() => setAreasDropdownOpen(false)}
                      className="text-xs font-bold text-[#0F2557] hover:text-[#DC2626] flex items-center gap-1"
                    >
                      <span>Coverage Hub &amp; Map</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <span className="text-[10px] text-slate-400">HQ: Colombo 14</span>
                  </div>
                </div>
              )}
            </div>

            {/* 4. Packages & Quote */}
            <Link
              href="/pricing"
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 ${
                pathname === "/pricing"
                  ? "text-[#DC2626] font-extrabold bg-[#F8FAFC]"
                  : "text-[#0F2557] hover:text-[#DC2626] hover:bg-slate-50"
              }`}
            >
              Packages &amp; Quote
            </Link>

            {/* 5. Clients & Results */}
            <Link
              href="/clients"
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 ${
                pathname === "/clients"
                  ? "text-[#DC2626] font-extrabold bg-[#F8FAFC]"
                  : "text-[#0F2557] hover:text-[#DC2626] hover:bg-slate-50"
              }`}
            >
              Clients &amp; Results
            </Link>

            {/* 6. About */}
            <Link
              href="/about"
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 ${
                pathname === "/about"
                  ? "text-[#DC2626] font-extrabold bg-[#F8FAFC]"
                  : "text-[#0F2557] hover:text-[#DC2626] hover:bg-slate-50"
              }`}
            >
              About
            </Link>

            {/* 7. Contact */}
            <Link
              href="/contact"
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 ${
                pathname === "/contact"
                  ? "text-[#DC2626] font-extrabold bg-[#F8FAFC]"
                  : "text-[#0F2557] hover:text-[#DC2626] hover:bg-slate-50"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Primary CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact#quote"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl font-bold text-xs text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-sm hover:shadow transition-all duration-150 btn-pressable btn-shine active:scale-95 group"
            >
              <span>Get Free Quote</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile Right Action: Clean Menu Toggle Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-10 h-10 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[#0F2557] flex items-center justify-center active:scale-95 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#0F2557]"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-[#0F2557]" />
              ) : (
                <Menu className="w-5 h-5 text-[#0F2557]" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer: Solid Full-Viewport Modal (Rendered outside <header> to avoid backdrop-filter trap) */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-[100] bg-white flex flex-col justify-between animate-fade-in h-screen h-[100dvh]"
        >
          {/* Top Bar inside Drawer: Logo + Single Clean Close Button */}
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

          {/* Navigation Links and Accordions Body */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2">
            {/* 1. Home Link */}
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                pathname === "/"
                  ? "text-[#DC2626] bg-[#F8FAFC] border-l-4 border-[#DC2626]"
                  : "text-[#0F2557] hover:bg-slate-50"
              }`}
            >
              <span>Home</span>
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </Link>

            {/* 2. Services Accordion */}
            <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
              <button
                type="button"
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="w-full flex items-center justify-between px-4 py-3 text-sm font-bold text-[#0F2557] bg-slate-50 hover:bg-slate-100 transition-colors"
                aria-expanded={mobileServicesOpen}
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#DC2626]" />
                  <span>Services (All 8 Specializations)</span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                    mobileServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileServicesOpen && (
                <div className="p-2 space-y-1 bg-white border-t border-slate-100">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block px-3 py-1">
                    Residential Care
                  </span>
                  {RESIDENTIAL_SERVICES.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:text-[#DC2626] hover:bg-slate-50"
                    >
                      <span>{s.name}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
                    </Link>
                  ))}

                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block px-3 pt-2 pb-1 border-t border-slate-100 mt-1">
                    Commercial &amp; Institutional
                  </span>
                  {COMMERCIAL_SERVICES.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:text-[#DC2626] hover:bg-slate-50"
                    >
                      <span>{s.name}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
                    </Link>
                  ))}

                  <div className="pt-2 border-t border-slate-100 px-1">
                    <Link
                      href="/services"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold text-[#DC2626] bg-red-50 hover:bg-red-100 transition-colors"
                    >
                      <span>View All Services Directory</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* 3. Service Areas Accordion */}
            <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
              <button
                type="button"
                onClick={() => setMobileAreasOpen(!mobileAreasOpen)}
                className="w-full flex items-center justify-between px-4 py-3 text-sm font-bold text-[#0F2557] bg-slate-50 hover:bg-slate-100 transition-colors"
                aria-expanded={mobileAreasOpen}
              >
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#0F2557]" />
                  <span>Coverage Areas (Colombo 1–15)</span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                    mobileAreasOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileAreasOpen && (
                <div className="p-2 space-y-1 bg-white border-t border-slate-100">
                  {COVERAGE_AREAS.map((area) => (
                    <Link
                      key={area.href}
                      href={area.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:text-[#DC2626] hover:bg-slate-50"
                    >
                      <div>
                        <div className="font-bold text-[#0B1B3D]">{area.name}</div>
                        <div className="text-[10px] text-slate-500">{area.tag}</div>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
                    </Link>
                  ))}

                  <div className="pt-2 border-t border-slate-100 px-1">
                    <Link
                      href="/areas"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold text-[#0F2557] bg-slate-100 hover:bg-slate-200 transition-colors"
                    >
                      <span>View Coverage Map &amp; Matrix</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* 4. Packages & Quote */}
            <Link
              href="/pricing"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                pathname === "/pricing"
                  ? "text-[#DC2626] bg-[#F8FAFC] border-l-4 border-[#DC2626]"
                  : "text-[#0F2557] hover:bg-slate-50"
              }`}
            >
              <span>Packages &amp; Quote</span>
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </Link>

            {/* 5. Clients & Results */}
            <Link
              href="/clients"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                pathname === "/clients"
                  ? "text-[#DC2626] bg-[#F8FAFC] border-l-4 border-[#DC2626]"
                  : "text-[#0F2557] hover:bg-slate-50"
              }`}
            >
              <span>Clients &amp; Results</span>
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </Link>

            {/* 6. About */}
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                pathname === "/about"
                  ? "text-[#DC2626] bg-[#F8FAFC] border-l-4 border-[#DC2626]"
                  : "text-[#0F2557] hover:bg-slate-50"
              }`}
            >
              <span>About Target Environmental</span>
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </Link>

            {/* 7. Contact */}
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                pathname === "/contact"
                  ? "text-[#DC2626] bg-[#F8FAFC] border-l-4 border-[#DC2626]"
                  : "text-[#0F2557] hover:bg-slate-50"
              }`}
            >
              <span>Contact Headquarters</span>
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </Link>
          </div>

          {/* Bottom Actions: High-Impact Quote CTA & Direct Call/WhatsApp Buttons */}
          <div className="p-4 border-t border-slate-200 bg-slate-50 shrink-0 space-y-2.5 pb-[max(env(safe-area-inset-bottom),16px)]">
            <Link
              href="/contact#quote"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-md text-center text-sm active:scale-95 btn-shine"
            >
              <span>Request a Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            {/* Direct Hotlines Strip */}
            <div className="grid grid-cols-2 gap-2">
              <a
                href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white border border-slate-200 text-xs font-bold text-[#0F2557] hover:bg-slate-100 active:scale-95 transition-all shadow-2xs"
              >
                <Phone className="w-3.5 h-3.5 text-[#DC2626]" />
                <span>011 436 1614</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 active:scale-95 transition-all shadow-2xs"
              >
                <MessageSquare className="w-3.5 h-3.5 text-white" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
