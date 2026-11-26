"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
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
  Tag,
  Building2,
  Users,
  ShieldCheck,
  HelpCircle,
  Images,
  Star,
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
    href: "/areas/western-province",
    desc: "Dehiwala, Mount Lavinia, Nugegoda, Rajagiriya, Kotte & Battaramulla",
    tag: "Daily Route Vans",
  },
];

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [areasDropdownOpen, setAreasDropdownOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Mobile Accordion States (expand only the active section by default so the menu fits small screens cleanly)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(() => pathname.startsWith("/services"));
  const [mobileAreasOpen, setMobileAreasOpen] = useState(() => pathname.startsWith("/areas"));

  useEffect(() => {
    setMounted(true);
  }, []);

  const servicesDropdownRef = useRef<HTMLDivElement>(null);
  const areasDropdownRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const closedByNavigationRef = useRef<boolean>(false);

  // Hover-intent timeout references (180ms delay prevents accidental mouse drop)
  const servicesTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const areasTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Swipe to close mobile drawer on touch devices
  const touchStartXRef = useRef<number | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current !== null) {
      const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
      if (deltaX > 60) {
        closedByNavigationRef.current = false;
        setMobileMenuOpen(false);
      }
      touchStartXRef.current = null;
    }
  };

  const closeDrawerForNavigation = () => {
    closedByNavigationRef.current = true;
    setMobileMenuOpen(false);
  };

  // Close menus on route change & keep active accordion synced
  useEffect(() => {
    closedByNavigationRef.current = true;
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setAreasDropdownOpen(false);
    setMobileServicesOpen(pathname.startsWith("/services"));
    setMobileAreasOpen(pathname.startsWith("/areas"));
  }, [pathname]);

  // Handle scroll state
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Services dropdown hover handlers with 180ms hover-intent delay
  const handleServicesEnter = () => {
    if (servicesTimeoutRef.current) clearTimeout(servicesTimeoutRef.current);
    if (areasTimeoutRef.current) clearTimeout(areasTimeoutRef.current);
    setAreasDropdownOpen(false);
    setServicesDropdownOpen(true);
  };

  const handleServicesLeave = () => {
    servicesTimeoutRef.current = setTimeout(() => {
      setServicesDropdownOpen(false);
    }, 180);
  };

  // Areas dropdown hover handlers with 180ms hover-intent delay
  const handleAreasEnter = () => {
    if (areasTimeoutRef.current) clearTimeout(areasTimeoutRef.current);
    if (servicesTimeoutRef.current) clearTimeout(servicesTimeoutRef.current);
    setServicesDropdownOpen(false);
    setAreasDropdownOpen(true);
  };

  const handleAreasLeave = () => {
    areasTimeoutRef.current = setTimeout(() => {
      setAreasDropdownOpen(false);
    }, 180);
  };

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
      if (servicesTimeoutRef.current) clearTimeout(servicesTimeoutRef.current);
      if (areasTimeoutRef.current) clearTimeout(areasTimeoutRef.current);
    };
  }, []);

  // Lock body scroll and trap keyboard focus inside the mobile menu drawer when open
  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    closedByNavigationRef.current = false;
    const triggerEl = menuTriggerRef.current;

    const focusTimer = setTimeout(() => {
      const firstFocusable = drawerRef.current?.querySelector<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      firstFocusable?.focus();
    }, 50);

    const handleTrap = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !drawerRef.current) return;
      const focusables = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleTrap);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleTrap);
      document.body.style.overflow = "";
      if (!closedByNavigationRef.current) {
        triggerEl?.focus();
      }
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
            <div className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#FCA5A5] shrink-0" />
              <a
                href="tel:+94114361614"
                className="font-bold text-white hover:text-[#FCA5A5] transition-colors"
                title="Call Target Environmental Services Hotline 1"
              >
                011 436 1614
              </a>
              <span className="text-slate-500">/</span>
              <a
                href="tel:+94114361615"
                className="font-bold text-white hover:text-[#FCA5A5] transition-colors"
                title="Call Target Environmental Services Hotline 2"
              >
                011 436 1615
              </a>
            </div>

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

      {/* Main Sticky Header with Top-Level Stacking Context (z-50) */}
      <header
        className={`sticky top-0 z-50 transition-all duration-200 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md py-2 md:py-2.5 border-b border-slate-200"
            : "bg-white/95 backdrop-blur-sm py-2.5 md:py-3.5 border-b border-slate-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4 h-16 md:h-auto">
          {/* Logo with compact mobile option */}
          <Logo className="shrink-0" compactOnMobile={true} />

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
            {/* 1. Home */}
            <Link
              href="/"
              prefetch={true}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 ${
                pathname === "/"
                  ? "text-[#DC2626] font-extrabold bg-[#F8FAFC]"
                  : "text-[#0F2557] hover:text-[#DC2626] hover:bg-slate-50"
              }`}
            >
              Home
            </Link>

            {/* 2. Services Mega-Menu Dropdown (Hover-Intent + Click Toggle + Keyboard) */}
            <div
              ref={servicesDropdownRef}
              className="relative"
              onMouseEnter={handleServicesEnter}
              onMouseLeave={handleServicesLeave}
            >
              <button
                type="button"
                onClick={() => {
                  setAreasDropdownOpen(false);
                  setServicesDropdownOpen((prev) => !prev);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setServicesDropdownOpen((prev) => !prev);
                  }
                }}
                aria-expanded={servicesDropdownOpen}
                aria-haspopup="true"
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 cursor-pointer ${
                  isServicesActive || servicesDropdownOpen
                    ? "text-[#DC2626] font-extrabold bg-[#F8FAFC]"
                    : "text-[#0F2557] hover:text-[#DC2626] hover:bg-slate-50"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesDropdownOpen ? "rotate-180 text-[#DC2626]" : "text-slate-600"
                  }`}
                />
              </button>

              {/* Invisible Hover Bridge (prevents mouseleave when cursor travels to dropdown) */}
              <div className="absolute top-full left-0 right-0 h-3 pointer-events-auto" />

              {/* Mega-Menu Panel: 100% Solid Opaque Background, z-[60], shadow-2xl */}
              <AnimatePresence>
                {servicesDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-[calc(100%+6px)] left-[-60px] sm:left-[-100px] lg:left-[-140px] xl:left-[-180px] w-[740px] max-w-[92vw] bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 z-[60]"
                    role="menu"
                    aria-label="Services Mega-Menu"
                    onMouseEnter={handleServicesEnter}
                    onMouseLeave={handleServicesLeave}
                  >
                  <div className="grid grid-cols-2 gap-7">
                    {/* Residential Services Column */}
                    <div>
                      <div className="flex items-center gap-2 pb-3 mb-3 border-b border-slate-100">
                        <div className="w-7 h-7 rounded-lg bg-red-50 text-[#DC2626] flex items-center justify-center shrink-0">
                          <HomeIcon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-black uppercase tracking-wider text-[#0F2557]">
                            Residential Cleaning
                          </p>
                          <p className="text-[11px] text-slate-500">Homes, apartments &amp; residencies</p>
                        </div>
                      </div>

                      <div className="space-y-1">
                        {RESIDENTIAL_SERVICES.map((s) => (
                          <Link
                            key={s.href}
                            href={s.href}
                            prefetch={true}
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
                        <div className="w-7 h-7 rounded-lg bg-blue-50 text-[#0F2557] flex items-center justify-center shrink-0">
                          <Building className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-black uppercase tracking-wider text-[#0F2557]">
                            Commercial &amp; Institutional
                          </p>
                          <p className="text-[11px] text-slate-500">Corporate, healthcare &amp; state sites</p>
                        </div>
                      </div>

                      <div className="space-y-1">
                        {COMMERCIAL_SERVICES.map((s) => (
                          <Link
                            key={s.href}
                            href={s.href}
                            prefetch={true}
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
                      <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                      <span>550+ Permanent Staff • 100% Eco-Safe Bio Detergents</span>
                    </div>
                    <Link
                      href="/services"
                      prefetch={true}
                      onClick={() => setServicesDropdownOpen(false)}
                      className="text-xs font-extrabold text-[#DC2626] hover:text-[#B91C1C] flex items-center gap-1 group"
                    >
                      <span>Explore All 8 Services Hub</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            </div>

            {/* 3. Service Areas Dropdown (Hover-Intent + Click Toggle + Keyboard) */}
            <div
              ref={areasDropdownRef}
              className="relative"
              onMouseEnter={handleAreasEnter}
              onMouseLeave={handleAreasLeave}
            >
              <button
                type="button"
                onClick={() => {
                  setServicesDropdownOpen(false);
                  setAreasDropdownOpen((prev) => !prev);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setAreasDropdownOpen((prev) => !prev);
                  }
                }}
                aria-expanded={areasDropdownOpen}
                aria-haspopup="true"
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 cursor-pointer ${
                  isAreasActive || areasDropdownOpen
                    ? "text-[#DC2626] font-extrabold bg-[#F8FAFC]"
                    : "text-[#0F2557] hover:text-[#DC2626] hover:bg-slate-50"
                }`}
              >
                <span>Service Areas</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    areasDropdownOpen ? "rotate-180 text-[#DC2626]" : "text-slate-600"
                  }`}
                />
              </button>

              {/* Invisible Hover Bridge */}
              <div className="absolute top-full left-0 right-0 h-3 pointer-events-auto" />

              {/* Areas Dropdown Panel: 100% Solid Opaque Background, z-[60], shadow-2xl */}
              <AnimatePresence>
                {areasDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-[calc(100%+6px)] left-0 w-[390px] max-w-[90vw] bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 z-[60]"
                    role="menu"
                    aria-label="Coverage Areas Dropdown"
                    onMouseEnter={handleAreasEnter}
                    onMouseLeave={handleAreasLeave}
                  >
                    <div className="space-y-1.5">
                      {COVERAGE_AREAS.map((area) => (
                        <Link
                          key={area.href}
                          href={area.href}
                          prefetch={true}
                          onClick={() => setAreasDropdownOpen(false)}
                          className="block p-3 rounded-xl hover:bg-slate-50 transition-colors group"
                          role="menuitem"
                        >
                          <div className="flex items-center justify-between mb-0.5">
                            <span className="text-xs font-bold text-[#0B1B3D] group-hover:text-[#DC2626] transition-colors">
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
                        prefetch={true}
                        onClick={() => setAreasDropdownOpen(false)}
                        className="text-xs font-bold text-[#0F2557] hover:text-[#DC2626] flex items-center gap-1 transition-colors"
                      >
                        <span>All Service Areas Hub &amp; Map</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <span className="text-[10px] text-slate-600 font-semibold">HQ: Colombo 14</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 4. Packages & Quote */}
            <Link
              href="/pricing"
              prefetch={true}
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
              prefetch={true}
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
              prefetch={true}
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
              prefetch={true}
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
              prefetch={true}
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl font-bold text-xs text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-sm hover:shadow transition-all duration-150 btn-pressable btn-shine active:scale-95 group"
            >
              <span>Get Free Quote</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile Right Action: WhatsApp Quick Action + 44x44px Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl bg-emerald-50 text-emerald-600 hover:bg-emerald-100 border border-emerald-200 flex items-center justify-center active:scale-95 transition-all shadow-2xs"
              aria-label="Direct WhatsApp Consultation"
              title="Chat on WhatsApp: 077 763 8087"
            >
              <MessageSquare className="w-5 h-5 text-emerald-600" />
            </a>
            <button
              ref={menuTriggerRef}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[#0F2557] flex items-center justify-center active:scale-95 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#0F2557]"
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

      {/* Attractive Mobile Sidebar mounted directly onto document.body to guarantee zero layout trapping (lg:hidden, w-[88vw] max-w-[360px], z-[100]) */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {mobileMenuOpen && (
              <div className="lg:hidden fixed inset-0 z-[100] flex justify-end">
                {/* Backdrop Fade with Blur */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-hidden="true"
                />

                {/* Slide-Over Drawer Body */}
                <motion.div
                  ref={drawerRef}
                  role="dialog"
                  aria-modal="true"
                  aria-label="Mobile Navigation Menu"
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", damping: 28, stiffness: 280 }}
                  className="relative w-[88vw] max-w-[360px] h-[100dvh] max-h-[100dvh] bg-white shadow-2xl flex flex-col justify-between z-10 overscroll-contain overflow-hidden"
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                >
                  {/* Sidebar Header: Crisp White Branded Header with Logo & 44x44px Close Button */}
                  <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-slate-100 shrink-0">
                    <Logo className="shrink-0" compactOnMobile={true} />
                    <button
                      type="button"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[#0F2557] flex items-center justify-center active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-[#0F2557]"
                      aria-label="Close navigation menu"
                    >
                      <X className="w-5 h-5 text-[#0F2557]" />
                    </button>
                  </div>

                  {/* Top Quick-Action Hero Card: Quote + WhatsApp (44px touch targets, no duplicate hotline) */}
                  <div className="px-3.5 py-2.5 bg-slate-50/90 border-b border-slate-200/80 shrink-0 grid grid-cols-2 gap-2">
                    <Link
                      href="/contact#quote"
                      prefetch={true}
                      onClick={closeDrawerForNavigation}
                      className="min-h-[44px] flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-sm text-center text-xs active:scale-95 btn-shine transition-all"
                    >
                      <span>Free Quote</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl font-bold text-white bg-[#16A34A] hover:bg-[#15803D] shadow-sm text-center text-xs active:scale-95 transition-all"
                      title="Chat on WhatsApp: 077 763 8087"
                    >
                      <MessageSquare className="w-3.5 h-3.5 shrink-0 text-white" />
                      <span>WhatsApp</span>
                    </a>
                  </div>

                  {/* Navigation Links and Accordions Body with 44px Targets & Active Route Highlights */}
                  <div className="flex-1 overflow-y-auto min-h-0 px-3.5 py-3 space-y-1.5 overscroll-contain">
                    {/* 1. Home Link */}
                    <Link
                      href="/"
                      prefetch={true}
                      onClick={closeDrawerForNavigation}
                      className={`min-h-[44px] flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                        pathname === "/"
                          ? "bg-red-50 text-[#DC2626] font-extrabold border-l-4 border-[#DC2626]"
                          : "text-[#0F2557] hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <HomeIcon className="w-4 h-4 text-slate-500" />
                        <span>Home</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </Link>

                    {/* 2. Services Accordion with Grid Height Animation */}
                    <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                        className={`w-full min-h-[44px] flex items-center justify-between px-3.5 py-2.5 text-xs font-bold transition-colors ${
                          isServicesActive
                            ? "bg-red-50/80 text-[#DC2626] border-l-4 border-[#DC2626]"
                            : "text-[#0F2557] bg-slate-50 hover:bg-slate-100"
                        }`}
                        aria-expanded={mobileServicesOpen}
                      >
                        <div className="flex items-center gap-2.5">
                          <Sparkles className="w-4 h-4 text-[#DC2626]" />
                          <span>Services (8 Types)</span>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-600 transition-transform duration-200 ${
                            mobileServicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <div
                        className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                          mobileServicesOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden min-h-0 bg-white">
                          <div className="p-1.5 space-y-0.5 border-t border-slate-100">
                            <span className="text-[9.5px] font-black uppercase tracking-wider text-slate-600 block px-3 py-1">
                              Residential Care
                            </span>
                            {RESIDENTIAL_SERVICES.map((s) => {
                              const isActive = pathname === s.href;
                              return (
                                <Link
                                  key={s.href}
                                  href={s.href}
                                  prefetch={true}
                                  onClick={closeDrawerForNavigation}
                                  className={`min-h-[44px] flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors ${
                                    isActive
                                      ? "bg-red-50 text-[#DC2626] font-bold"
                                      : "font-medium text-slate-700 hover:text-[#DC2626] hover:bg-slate-50"
                                  }`}
                                >
                                  <span>{s.name}</span>
                                  <ChevronRight className={`w-3.5 h-3.5 ${isActive ? "text-[#DC2626]" : "text-slate-400"}`} />
                                </Link>
                              );
                            })}

                            <span className="text-[9.5px] font-black uppercase tracking-wider text-slate-600 block px-3 pt-2 pb-0.5 border-t border-slate-100 mt-1">
                              Commercial &amp; Institutional
                            </span>
                            {COMMERCIAL_SERVICES.map((s) => {
                              const isActive = pathname === s.href;
                              return (
                                <Link
                                  key={s.href}
                                  href={s.href}
                                  prefetch={true}
                                  onClick={closeDrawerForNavigation}
                                  className={`min-h-[44px] flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors ${
                                    isActive
                                      ? "bg-red-50 text-[#DC2626] font-bold"
                                      : "font-medium text-slate-700 hover:text-[#DC2626] hover:bg-slate-50"
                                  }`}
                                >
                                  <span>{s.name}</span>
                                  <ChevronRight className={`w-3.5 h-3.5 ${isActive ? "text-[#DC2626]" : "text-slate-400"}`} />
                                </Link>
                              );
                            })}

                            <div className="pt-1.5 border-t border-slate-100 px-1">
                              <Link
                                href="/services"
                                prefetch={true}
                                onClick={closeDrawerForNavigation}
                                className="w-full min-h-[44px] flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold text-[#DC2626] bg-red-50 hover:bg-red-100 transition-colors"
                              >
                                <span>View All Services Directory</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 3. Service Areas Accordion with Grid Height Animation */}
                    <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
                      <button
                        type="button"
                        onClick={() => setMobileAreasOpen(!mobileAreasOpen)}
                        className={`w-full min-h-[44px] flex items-center justify-between px-3.5 py-2.5 text-xs font-bold transition-colors ${
                          isAreasActive
                            ? "bg-red-50/80 text-[#DC2626] border-l-4 border-[#DC2626]"
                            : "text-[#0F2557] bg-slate-50 hover:bg-slate-100"
                        }`}
                        aria-expanded={mobileAreasOpen}
                      >
                        <div className="flex items-center gap-2.5">
                          <MapPin className="w-4 h-4 text-[#0F2557]" />
                          <span>Service Areas</span>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-600 transition-transform duration-200 ${
                            mobileAreasOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <div
                        className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                          mobileAreasOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden min-h-0 bg-white">
                          <div className="p-1.5 space-y-0.5 border-t border-slate-100">
                            {COVERAGE_AREAS.map((area) => {
                              const isActive = pathname === area.href;
                              return (
                                <Link
                                  key={area.href}
                                  href={area.href}
                                  prefetch={true}
                                  onClick={closeDrawerForNavigation}
                                  className={`min-h-[44px] flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors ${
                                    isActive
                                      ? "bg-red-50 text-[#DC2626] font-bold"
                                      : "font-medium text-slate-700 hover:text-[#DC2626] hover:bg-slate-50"
                                  }`}
                                >
                                  <div>
                                    <div className={`font-bold text-xs ${isActive ? "text-[#DC2626]" : "text-[#0B1B3D]"}`}>
                                      {area.name}
                                    </div>
                                    <div className="text-[10px] text-slate-600">{area.tag}</div>
                                  </div>
                                  <ChevronRight className={`w-3.5 h-3.5 ${isActive ? "text-[#DC2626]" : "text-slate-400"}`} />
                                </Link>
                              );
                            })}

                            <div className="pt-1.5 border-t border-slate-100 px-1">
                              <Link
                                href="/areas"
                                prefetch={true}
                                onClick={closeDrawerForNavigation}
                                className="w-full min-h-[44px] flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold text-[#0F2557] bg-slate-100 hover:bg-slate-200 transition-colors"
                              >
                                <span>All Service Areas Hub &amp; Map</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 4. Packages & Quote */}
                    <Link
                      href="/pricing"
                      prefetch={true}
                      onClick={closeDrawerForNavigation}
                      className={`min-h-[44px] flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                        pathname === "/pricing"
                          ? "bg-red-50 text-[#DC2626] font-extrabold border-l-4 border-[#DC2626]"
                          : "text-[#0F2557] hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Tag className="w-4 h-4 text-slate-500" />
                        <span>Packages &amp; Quote</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </Link>

                    {/* 5. Clients & Results */}
                    <Link
                      href="/clients"
                      prefetch={true}
                      onClick={closeDrawerForNavigation}
                      className={`min-h-[44px] flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                        pathname === "/clients"
                          ? "bg-red-50 text-[#DC2626] font-extrabold border-l-4 border-[#DC2626]"
                          : "text-[#0F2557] hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Building2 className="w-4 h-4 text-slate-500" />
                        <span>Clients &amp; Results</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </Link>

                    {/* 6. About */}
                    <Link
                      href="/about"
                      prefetch={true}
                      onClick={closeDrawerForNavigation}
                      className={`min-h-[44px] flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                        pathname === "/about"
                          ? "bg-red-50 text-[#DC2626] font-extrabold border-l-4 border-[#DC2626]"
                          : "text-[#0F2557] hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Users className="w-4 h-4 text-slate-500" />
                        <span>About Target Environmental</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </Link>

                    {/* 7. Contact */}
                    <Link
                      href="/contact"
                      prefetch={true}
                      onClick={closeDrawerForNavigation}
                      className={`min-h-[44px] flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                        pathname === "/contact"
                          ? "bg-red-50 text-[#DC2626] font-extrabold border-l-4 border-[#DC2626]"
                          : "text-[#0F2557] hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Phone className="w-4 h-4 text-slate-500" />
                        <span>Contact Headquarters</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </Link>

                    {/* Compact Quick Links Row: FAQ, Gallery, Reviews */}
                    <div className="pt-2 mt-2 border-t border-slate-100 grid grid-cols-3 gap-1.5">
                      <Link
                        href="/faq"
                        prefetch={true}
                        onClick={closeDrawerForNavigation}
                        className={`min-h-[44px] flex items-center justify-center gap-1 px-2 py-2 rounded-xl text-[11px] font-bold border transition-colors ${
                          pathname === "/faq"
                            ? "bg-red-50 text-[#DC2626] border-red-200"
                            : "bg-slate-50 text-[#0F2557] border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>FAQ</span>
                      </Link>
                      <Link
                        href="/gallery"
                        prefetch={true}
                        onClick={closeDrawerForNavigation}
                        className={`min-h-[44px] flex items-center justify-center gap-1 px-2 py-2 rounded-xl text-[11px] font-bold border transition-colors ${
                          pathname === "/gallery"
                            ? "bg-red-50 text-[#DC2626] border-red-200"
                            : "bg-slate-50 text-[#0F2557] border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        <Images className="w-3.5 h-3.5 shrink-0" />
                        <span>Gallery</span>
                      </Link>
                      <Link
                        href="/testimonials"
                        prefetch={true}
                        onClick={closeDrawerForNavigation}
                        className={`min-h-[44px] flex items-center justify-center gap-1 px-2 py-2 rounded-xl text-[11px] font-bold border transition-colors ${
                          pathname === "/testimonials"
                            ? "bg-red-50 text-[#DC2626] border-red-200"
                            : "bg-slate-50 text-[#0F2557] border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        <Star className="w-3.5 h-3.5 shrink-0" />
                        <span>Reviews</span>
                      </Link>
                    </div>
                  </div>

                  {/* Sidebar Footer (Pinned Bottom): Direct Dual Hotlines + Trust Assurance */}
                  <div className="p-3 border-t border-slate-200 bg-slate-50 shrink-0 space-y-2 pb-[max(env(safe-area-inset-bottom),12px)]">
                    <div className="flex [@media(max-height:520px)]:hidden items-center justify-center gap-1.5 py-1 px-2 rounded-lg bg-emerald-50 border border-emerald-200 text-[10.5px] font-bold text-emerald-800">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>550+ Police-Vetted Staff • 24-Hr Guarantee</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href="tel:+94114361614"
                        className="min-h-[44px] flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#0F2557] hover:bg-[#0B1B3D] text-white text-xs font-bold active:scale-95 transition-all shadow-xs"
                        title="Call Hotline: 011 436 1614"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#FCA5A5] shrink-0" />
                        <span>011 436 1614</span>
                      </a>
                      <a
                        href="tel:+94114361615"
                        className="min-h-[44px] flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#0F2557] hover:bg-[#0B1B3D] text-white text-xs font-bold active:scale-95 transition-all shadow-xs"
                        title="Call Hotline: 011 436 1615"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#FCA5A5] shrink-0" />
                        <span>011 436 1615</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
