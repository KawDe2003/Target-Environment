import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";

const BLOG_POSTS = [
  {
    id: "monsoon-home-hygiene-colombo",
    category: "Home Care",
    date: "Dec 2026",
    title: "Keeping Colombo Homes Mold-Free During Monsoon Season",
    excerpt:
      "Practical steps to prevent dampness, bathroom tile buildup, and musty upholstery in humid coastal weather.",
    href: "/services/deep-cleaning",
  },
  {
    id: "office-sanitization-checklist",
    category: "Commercial",
    date: "Nov 2026",
    title: "Daily Office Hygiene Checklist for High-Traffic Workspaces",
    excerpt:
      "How structured desk, pantry, and washroom routines reduce sick days and keep commercial teams productive.",
    href: "/services/office-commercial-cleaning",
  },
  {
    id: "eco-safe-cleaning-for-families",
    category: "Eco-Safe",
    date: "Oct 2026",
    title: "Why Non-Toxic Detergents Matter for Children and Pets",
    excerpt:
      "Choosing biodegradable, low-fume cleaning solutions that sanitize floors and kitchens without harsh chemical residue.",
    href: "/services/residential-house-cleaning",
  },
];

export default function BlogSection() {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-[#F8FAFC] border-t border-slate-200 scroll-mt-20" id="blog">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#DC2626] block mb-2">
              Cleaning Tips &amp; Guides
            </span>
            <h2 className="fluid-h2 font-bold text-[#0B1B3D] tracking-tight">
              Latest From Our Blog
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0F2557] hover:text-[#DC2626] transition-colors"
          >
            <span>Explore Our Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs hover:shadow-md hover:border-[#0F2557]/30 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                  <span className="font-bold text-[#0F2557] bg-[#F8FAFC] px-2.5 py-1 rounded-full border border-slate-200">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.date}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#0B1B3D] leading-snug mb-2">
                  {post.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <Link
                href={post.href}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2557] hover:text-[#DC2626] transition-colors group"
              >
                <span>Read Guide</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
