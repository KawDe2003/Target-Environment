import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="py-24 bg-white">
      <div className="container-x max-w-lg text-center space-y-5">
        <p className="text-xs font-bold uppercase tracking-widest text-leaf">
          404 &middot; Page Not Found
        </p>
        <h1 className="font-heading text-3xl font-bold text-ink">
          We couldn&apos;t find that page
        </h1>
        <p className="text-sm text-ink-muted leading-relaxed">
          The page you requested may have been moved or removed. Return to the home page or browse our cleaning services.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link href="/" className="btn-gold">
            <span>Back to Home</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link href="/services" className="btn-ghost">
            <span>Our Services</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
