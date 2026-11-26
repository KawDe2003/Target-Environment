import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  SERVICES,
  SITE_CONFIG,
  getServiceBySlug,
  ALL_SERVICE_SLUGS,
  FAQS,
} from "@/lib/config";
import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  MapPin,
  MessageSquare,
  ArrowRight,
  Phone,
  ChevronRight,
  Check,
  Leaf,
  Users,
  Award,
  Sparkles,
} from "@/components/icons";
import CTASection from "@/components/CTASection";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALL_SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://target-env.vercel.app";
  const canonicalUrl = `${siteUrl}/services/${slug}`;
  const serviceImage = service.image || "/images/hero-slide-1.jpg";

  return {
    title: `${service.title} in Colombo, Sri Lanka | 550+ Vetted Crew`,
    description: `${service.shortDesc} Professional ${service.title.toLowerCase()} across Colombo 1–15 & Western Province suburbs by Target Environmental Services (Est. 1999). 100% eco-safe, police-cleared personnel.`,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${service.title} | Target Environmental Services Colombo`,
      description: service.shortDesc,
      url: canonicalUrl,
      type: "website",
      images: [
        {
          url: serviceImage,
          width: 1200,
          height: 630,
          alt: `${service.title} by Target Environmental Services Colombo`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} | Target Environmental Services`,
      description: service.shortDesc,
      images: [serviceImage],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const cleanWaNumber = (SITE_CONFIG.contact.whatsappNumber || "94777638087").replace(/[^0-9]/g, "");
  const waInquiryUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(
    `Hello Target Environmental Services! I would like to book or inquire about your "${service.title}" in Colombo.`
  )}`;

  // Find other services for related services section
  const relatedServices = SERVICES.filter((s) => s.id !== service.id).slice(0, 3);

  // Relevant FAQs
  const relevantFaqs = FAQS.slice(0, 4);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://target-env.vercel.app";
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "description": service.fullDesc,
    "provider": {
      "@type": "LocalBusiness",
      "name": "Target Environmental Services Company (Pvt) Ltd.",
      "telephone": "+94-11-436-1614",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "No. 38, Jethawana Road, Grandpass",
        "addressLocality": "Colombo 14",
        "addressCountry": "LK",
      },
    },
    "areaServed": {
      "@type": "AdministrativeArea",
      "name": "Colombo, Sri Lanka",
    },
    "serviceType": service.title,
    "offers": {
      "@type": "Offer",
      "priceCurrency": "LKR",
      "price": "Custom Quotation",
      "availability": "https://schema.org/InStock",
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": siteUrl,
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Services",
        "item": `${siteUrl}/services`,
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": service.title,
        "item": `${siteUrl}/services/${slug}`,
      },
    ],
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Breadcrumb Navigation Bar */}
      <nav aria-label="Breadcrumb" className="bg-white border-b border-slate-200 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ol className="flex items-center gap-2 text-xs font-semibold text-slate-500 overflow-x-auto whitespace-nowrap">
            <li>
              <Link href="/" className="hover:text-[#0F2557] transition-colors">
                Home
              </Link>
            </li>
            <li>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </li>
            <li>
              <Link href="/services" className="hover:text-[#0F2557] transition-colors">
                Services
              </Link>
            </li>
            <li>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </li>
            <li className="text-[#0B1B3D] font-extrabold truncate" aria-current="page">
              {service.title}
            </li>
          </ol>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#F8FAFC] to-white py-10 sm:py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#0F2557] text-xs font-bold border border-[#E2E8F0] shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
                <span>Specialized Colombo Service • Est. 1999</span>
              </div>

              <h1 className="fluid-h1 font-black text-[#0B1B3D] tracking-tight leading-[1.15]">
                {service.title} in Colombo
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed font-normal">
                {service.fullDesc}
              </p>

              {/* Quick Specs Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-2 text-left">
                <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold mb-1">
                    <Clock className="w-3.5 h-3.5 text-[#0F2557]" />
                    <span>Est. Duration</span>
                  </div>
                  <span className="font-black text-xs sm:text-sm text-[#0B1B3D]">{service.turnaroundTime}</span>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold mb-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
                    <span>Crew Standard</span>
                  </div>
                  <span className="font-black text-xs sm:text-sm text-[#0B1B3D]">Police-Vetted</span>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs col-span-2 sm:col-span-1">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold mb-1">
                    <Leaf className="w-3.5 h-3.5 text-[#16A34A]" />
                    <span>Detergents</span>
                  </div>
                  <span className="font-black text-xs sm:text-sm text-[#0B1B3D]">100% Eco-Safe</span>
                </div>
              </div>

              {/* Dual Action CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
                <a
                  href={waInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#16A34A] hover:bg-[#15803D] shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 text-white" />
                  <span>WhatsApp Instant Quote</span>
                </a>

                <Link
                  href="/contact"
                  className="btn-shine w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#DC2626] hover:bg-[#B91C1C] shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  <span>Request Written Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Photographic Showcase */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/11] sm:aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-slate-900 group">
                <Image
                  src={service.image || "/images/hero-slide-1.jpg"}
                  alt={`${service.title} in Colombo, Sri Lanka`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B3D]/80 via-transparent to-transparent pointer-events-none" />
                
                {/* Floating Badge */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-white/95 backdrop-blur-md border border-white/40 shadow-lg text-slate-800 flex items-center justify-between">
                  <div className="leading-tight">
                    <span className="text-[10px] uppercase font-black text-[#DC2626] block">
                      Target Environmental Field Operations
                    </span>
                    <span className="text-xs font-bold text-[#0B1B3D]">
                      Grandpass HQ Dispatch • Colombo 1–15
                    </span>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0 ml-2" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scope of Work / Room-by-Room Checklist */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#DC2626] block mb-2">
              Detailed Scope
            </span>
            <h2 className="fluid-h2 font-black text-[#0B1B3D] tracking-tight">
              What Is Included in {service.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Our standardized supervisor-checked procedures ensure comprehensive, consistent results every visit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.whatsIncluded.map((section, idx) => (
              <div
                key={idx}
                className="bg-[#F8FAFC] rounded-2xl p-5 sm:p-6 border border-[#E2E8F0] shadow-xs flex flex-col justify-between hover:border-[#0F2557]/40 card-hover-lift transition-all"
              >
                <div>
                  <h3 className="text-base font-bold text-[#0B1B3D] font-heading mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#0F2557]" />
                    <span>{section.title}</span>
                  </h3>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                    {section.items.map((item, iIdx) => (
                      <li key={iIdx} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Ideal For Strip */}
          <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#DC2626] shrink-0" />
              <span className="font-bold text-[#0B1B3D]">Recommended For:</span>
              <span className="text-slate-600">{service.idealFor}</span>
            </div>
            <Link
              href="/pricing"
              className="font-bold text-[#0F2557] hover:text-[#DC2626] transition-colors inline-flex items-center gap-1 shrink-0"
            >
              <span>Calculate Estimate</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Core Assurances */}
      <section className="py-12 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="sr-only">Core Service Assurances</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-start gap-4">
              <div className="p-3 rounded-xl bg-red-50 text-[#DC2626] shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-[#0B1B3D] mb-1">550+ Permanent Staff</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Never casual daily-wage contractors. All staff are full-time company employees with verified police background records.
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-start gap-4">
              <div className="p-3 rounded-xl bg-emerald-50 text-[#16A34A] shrink-0">
                <Leaf className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-[#0B1B3D] mb-1">Certified Eco-Safe Detergents</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Biodegradable non-toxic botanical formulations safe around infants, elderly relatives, and household pets.
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-start gap-4">
              <div className="p-3 rounded-xl bg-blue-50 text-[#0F2557] shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-[#0B1B3D] mb-1">24-Hour Free Re-Clean</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Backed by supervisor on-site walk-through. If any agreed item is missed, we re-clean within 24 hours at zero charge.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Relevant FAQs */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#DC2626] block mb-1">
              Common Questions
            </span>
            <h2 className="fluid-h2 font-black text-[#0B1B3D] tracking-tight">
              Frequently Asked Questions About {service.title}
            </h2>
          </div>

          <div className="space-y-4">
            {relevantFaqs.map((faq) => (
              <div
                key={faq.id}
                className="bg-[#F8FAFC] rounded-2xl p-5 border border-slate-200"
              >
                <h3 className="font-bold text-sm text-[#0B1B3D] mb-2 font-heading">
                  {faq.question}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#DC2626] block">
                Comprehensive Solutions
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-[#0B1B3D] font-heading">
                Other Specialized Cleaning Services
              </h2>
            </div>
            <Link
              href="/services"
              className="text-xs font-bold text-[#0F2557] hover:text-[#DC2626] transition-colors flex items-center gap-1"
            >
              <span>View All 8 Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rService) => (
              <Link
                key={rService.id}
                href={`/services/${rService.id}`}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md card-hover-lift transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={rService.image || "/images/hero-slide-1.jpg"}
                      alt={rService.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-base text-[#0B1B3D] group-hover:text-[#0F2557] transition-colors mb-1.5 font-heading">
                      {rService.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {rService.shortDesc}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-2 flex items-center text-xs font-bold text-[#DC2626] gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Explore Scope</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Global CTA Banner */}
      <CTASection />
    </main>
  );
}
