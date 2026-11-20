"use client";

import React, { useEffect, useState, useTransition } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export default function RouteProgressBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  // Complete progress on route change
  useEffect(() => {
    if (loading) {
      setProgress(100);
      const timer = setTimeout(() => {
        setLoading(false);
        setVisible(false);
        setProgress(0);
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [pathname, searchParams]);

  useEffect(() => {
    // Intercept internal link clicks to start progress bar instantly
    const handleLinkClick = (e: MouseEvent) => {
      try {
        // Respect prefers-reduced-motion safely
        if (
          typeof window !== "undefined" &&
          Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
        ) {
          return;
        }

        // Check if click is a normal left click without modifier keys
        if (
          e.defaultPrevented ||
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey
        ) {
          return;
        }

        const target = (e.target as HTMLElement)?.closest?.("a");
        if (!target) return;

        const href = target.getAttribute?.("href");
        if (!href) return;

        // Only track internal route navigations that are not hash jumps or downloads
        if (
          href.startsWith("/") &&
          !href.startsWith("/#") &&
          !href.startsWith("//") &&
          !target.getAttribute("download") &&
          target.getAttribute("target") !== "_blank"
        ) {
          const url = new URL(href, window.location.origin);
          // If navigating to a different pathname
          if (url.pathname !== window.location.pathname) {
            setVisible(true);
            setLoading(true);
            setProgress(15);

            // Animate smoothly to ~80% while route loads
            setTimeout(() => setProgress(45), 60);
            setTimeout(() => setProgress(78), 160);
          }
        }
      } catch {
        // Ignore any URL parsing edge cases
      }
    };

    document.addEventListener("click", handleLinkClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleLinkClick, { capture: true });
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 h-[3px] z-[99999] pointer-events-none bg-transparent"
    >
      <div
        className="h-full bg-[#DC2626] transition-all duration-200 ease-out"
        style={{
          width: `${progress}%`,
          boxShadow: "0 0 10px #DC2626, 0 0 5px #DC2626",
          opacity: progress === 100 ? 0 : 1,
          transitionProperty: "width, opacity",
          transitionDuration: progress === 100 ? "200ms" : "250ms",
        }}
      />
    </div>
  );
}
