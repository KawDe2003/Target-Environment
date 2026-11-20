import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Clock,
  CheckCircle2,
  Phone,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  Building,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import {
  SITE_CONFIG,
  COVERAGE_ZONES,
  getZoneBySlug,
  ALL_ZONE_SLUGS,
} from "@/lib/config";

interface AreaPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return ALL_ZONE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: AreaPageProps): Promise<Metadata> {
  const { slug } = await params;
  const zone = getZoneBySlug(slug);

  if (!zone) {
    return {
      title: "Service Area Not Found | Target Environmental Services",
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://target-env.vercel.app";
  const canonicalUrl = `${siteUrl}/areas/${slug}`;

  return {
    title: `${zone.name} Cleaning Services | Target Environmental Services Colombo`,
    description: `Professional residential, office, and commercial cleaning in ${zone.name}. Rapid dispatch from No. 38, Jethawana Road, Grandpass, Colombo 14. 550+ police-cleared personnel.`,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${zone.name} Cleaning Services | Target Environmental Services`,
      description: zone.description,
      url: canonicalUrl,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${zone.name} Cleaning Services | Target Environmental Services`,
      description: zone.description,
    },
  };
}

export default async function AreaDetailPage({ params }: AreaPageProps) {
  const { slug } = await params;
  const zone = getZoneBySlug(slug);

  if (!zone) {
    notFound();
  }

  const cleanWa = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const waUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    `Hello Target Environmental Services! I would like to book a cleaning service in ${zone.name}, Colombo.`
  )}`;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://target-env.vercel.app";

  // Schema.org LocalBusiness JSON-LD for local area
  const areaJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": `Target Environmental Services - ${zone.name}`,
    "image": `${siteUrl}/images/og-preview.svg`,
    "telephone": "+94-11-436-1614",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "No. 38, Jethawana Road, Grandpass",
      "addressLocality": "Colombo 14",
      "postalCode": "01400",
      "addressCountry": "LK",
    },
    "areaServed": zone.suburbs.map((s) => s.name),
    "description": zone.description,
  };

  const otherZones = COVERAGE_ZONES.filter((z) => z.id !== zone.id);

  return (
    <main className="min-h-screen bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(areaJsonLd) }}
      />

      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#F8FAFC] to-white py-10 sm:py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 mb-4">
            <Link href="/" className="hover:text-[#0F2557] font-semibold transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/areas" className="hover:text-[#0F2557] font-semibold transition-colors">
              Service Areas
            </Link>
            <span>/</span>
            <span className="text-[#0B1B3D] font-bold">{zone.name}</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 text-[#DC2626] text-xs font-bold mb-4 border border-red-100">
            <MapPin className="w-3.5 h-3.5 text-[#DC2626]" />
            <span>HQ Dispatch Hub: Colombo 14</span>
          </div>

          <h1 className="fluid-h1 font-black text-[#0B1B3D] tracking-tight max-w-4xl">
            {zone.headline}
          </h1>

          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            {zone.description}
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mt-6">
            <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
              <span className="text-[10px] uppercase font-black text-slate-400 block">Typical Dispatch</span>
              <span className="text-xs sm:text-sm font-bold text-[#0F2557]">{zone.dispatchTime}</span>
            </div>
            <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
              <span className="text-[10px] uppercase font-black text-slate-400 block">Fleet Base</span>
              <span className="text-xs sm:text-sm font-bold text-[#0F2557]">{zone.centralHub}</span>
            </div>
            <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
              <span className="text-[10px] uppercase font-black text-slate-400 block">Vetting Guarantee</span>
              <span className="text-xs sm:text-sm font-bold text-[#16A34A]">100% Police Cleared</span>
            </div>
          </div>

          {/* Dual CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-6">
            <a
              href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0F2557] hover:bg-[#0B1B3D] text-white text-xs sm:text-sm font-bold shadow-md transition-all active:scale-95"
            >
              <Phone className="w-4 h-4 text-[#FCA5A5]" />
              <span>Call Operations: 011 436 1614</span>
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-bold shadow-md transition-all active:scale-95"
            >
              <MessageSquare className="w-4 h-4 text-white" />
              <span>Book via WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Suburbs & Local Coverage Section */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Suburbs Grid */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-[#DC2626] block mb-1">
                  Locations Served
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-[#0B1B3D] font-heading">
                  Suburbs &amp; Districts in {zone.name}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Our uniformed teams provide on-site service to all residential complexes, offices, and commercial facilities in these areas:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {zone.suburbs.map((suburb) => (
                  <div
                    key={suburb.name}
                    className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 shadow-2xs flex items-center justify-between"
                  >
                    <div>
                      <h4 className="font-bold text-sm text-[#0B1B3D]">{suburb.name}</h4>
                      <p className="text-[11px] text-slate-500">{suburb.postal}</p>
                    </div>
                    <span className="text-[10px] font-bold text-[#0F2557] bg-white px-2 py-0.5 rounded-full border border-slate-200">
                      {suburb.tag}
                    </span>
                  </div>
                ))}
              </div>

              {/* Notable Landmarks */}
              <div className="pt-4 border-t border-slate-100">
                <span className="text-xs font-bold text-slate-700 block mb-2">
                  Key Corridors &amp; Landmarks in this Zone:
                </span>
                <div className="flex flex-wrap gap-2">
                  {zone.landmarks.map((landmark) => (
                    <span
                      key={landmark}
                      className="text-xs bg-slate-100 text-slate-700 px-3 py-1 rounded-full font-medium"
                    >
                      {landmark}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Recommended Cleaning Solutions in this Zone */}
            <div className="lg:col-span-5 bg-[#F8FAFC] p-6 sm:p-7 rounded-2xl border border-slate-200 space-y-4">
              <h3 className="text-lg font-bold text-[#0B1B3D] font-heading">
                Tailored Services for {zone.name}
              </h3>
              <p className="text-xs text-slate-600">
                Common cleaning specifications deployed across properties in this zone:
              </p>

              <div className="space-y-2.5">
                {zone.keyServices.map((serviceName) => (
                  <div key={serviceName} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                    <span>{serviceName}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-200">
                <Link
                  href="/contact#quote"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-md transition-all active:scale-95"
                >
                  <span>Request an Itemized Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Operational Zones */}
      <section className="py-10 sm:py-14 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-base font-bold text-[#0B1B3D] mb-4">
            Explore Other Colombo Dispatch Zones
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {otherZones.map((oz) => (
              <Link
                key={oz.id}
                href={`/areas/${oz.slug}`}
                className="p-4 rounded-xl bg-white border border-slate-200 hover:border-[#0F2557] shadow-2xs card-hover-lift flex items-center justify-between group"
              >
                <div>
                  <h4 className="font-bold text-sm text-[#0B1B3D] group-hover:text-[#DC2626] transition-colors">
                    {oz.name}
                  </h4>
                  <p className="text-[11px] text-slate-500">{oz.dispatchTime}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#DC2626] transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
