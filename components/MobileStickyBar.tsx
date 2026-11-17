"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Sparkles, Calculator, Award, FileText } from "@/components/icons";

interface TabItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  isSpecial?: boolean;
}

const TABS: TabItem[] = [
  { name: "Home", href: "/", icon: Home },
  { name: "Services", href: "/services", icon: Sparkles },
  { name: "Estimate", href: "/pricing", icon: Calculator },
  { name: "Clients", href: "/clients", icon: Award },
  { name: "Quote", href: "/contact", icon: FileText, isSpecial: true },
];

export default function MobileStickyBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile Bottom App Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-2xl pb-[max(env(safe-area-inset-bottom),8px)] pt-1.5 px-2 select-none"
    >
      <div className="grid grid-cols-5 items-center justify-items-center max-w-md mx-auto">
        {TABS.map((tab) => {
          const isActive = tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);
          const Icon = tab.icon;

          if (tab.isSpecial) {
            return (
              <Link
                key={tab.name}
                href={tab.href}
                className="flex flex-col items-center justify-center gap-1 w-full py-1 text-center group active:scale-95 transition-transform"
                aria-current={isActive ? "page" : undefined}
              >
                <div
                  className={`w-10 h-7 rounded-full flex items-center justify-center transition-colors shadow-xs ${
                    isActive
                      ? "bg-[#DC2626] text-white"
                      : "bg-[#DC2626]/10 text-[#DC2626] group-hover:bg-[#DC2626] group-hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4 stroke-[2.2]" />
                </div>
                <span
                  className={`text-[10px] font-extrabold tracking-tight leading-none ${
                    isActive ? "text-[#DC2626]" : "text-[#DC2626]"
                  }`}
                >
                  {tab.name}
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={tab.name}
              href={tab.href}
              className="flex flex-col items-center justify-center gap-1 w-full py-1 text-center group active:scale-95 transition-transform"
              aria-current={isActive ? "page" : undefined}
            >
              <div
                className={`relative transition-colors ${
                  isActive ? "text-[#DC2626]" : "text-slate-400 group-hover:text-[#0B1B3D]"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "stroke-[2.5]" : "stroke-[1.8]"}`} />
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#DC2626] animate-scale-in" />
                )}
              </div>
              <span
                className={`text-[10px] tracking-tight leading-none ${
                  isActive ? "text-[#DC2626] font-black" : "text-slate-500 font-semibold"
                }`}
              >
                {tab.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
