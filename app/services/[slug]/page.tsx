import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check, ArrowRight, Clock, ShieldCheck } from "lucide-react";
import { SERVICES, ALL_SERVICE_SLUGS } from "@/lib/config";
import { BLUR_DATA_URL } from "@/lib/motion";
import PageHeader from "@/components/site/PageHeader";
import ServiceCard from "@/components/site/ServiceCard";
import BeforeAfterSlider from "@/components/site/BeforeAfterSlider";
import CTABand from "@/components/site/CTABand";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALL_SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.id === slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.title,
    description: service.shortDesc,
    alternates: { canonical: `/services/${service.id}` },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.id === slug);
  if (!service) {
    notFound();
  }

  const related = SERVICES.filter((s) => s.id !== service.id).slice(0, 3);

  const pair = service.id.includes("carpet")
    ? { before: "/images/before-carpet.jpg", after: "/images/after-carpet.jpg" }
    : service.id.includes("construction")
    ? { before: "/images/before-construction.jpg", after: "/images/after-construction.jpg" }
    : service.id.includes("deep") || service.id.includes("kitchen")
    ? { before: "/images/before-kitchen.jpg", after: "/images/after-kitchen.jpg" }
    : { before: "/images/before-bathroom.jpg", after: "/images/after-bathroom.jpg" };

  return (
    <main>
      <PageHeader
        eyebrow={service.idealFor}
        title={service.title}
        description={service.shortDesc}
      />

      <section className="py-16 bg-white">
        <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-8">
            <div className="relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden border border-slate-200 bg-mint">
              <Image
                src={service.image || "/images/hero-slide-1.jpg"}
                alt={service.title}
                fill
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
            </div>

            <div className="space-y-3">
              <h2 className="font-heading text-2xl font-bold text-ink">
                Service Overview
              </h2>
              <p className="text-base text-ink-muted leading-relaxed">
                {service.fullDesc}
              </p>
            </div>

            <BeforeAfterSlider beforeSrc={pair.before} afterSrc={pair.after} />

            <div className="space-y-4">
              <h2 className="font-heading text-xl font-bold text-ink">
                What&apos;s Included
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.whatsIncluded.map((group) => (
                  <div
                    key={group.title}
                    className="rounded-2xl bg-mint border border-slate-200 p-5 space-y-3"
                  >
                    <h3 className="font-heading text-sm font-bold text-teal">
                      {group.title}
                    </h3>
                    <ul className="space-y-2 text-sm text-ink">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-leaf shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                  Quotation
                </p>
                <p className="font-heading text-2xl font-bold text-teal mt-1">
                  {service.startingPrice}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-100 text-sm">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-teal shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-ink">Turnaround</p>
                    <p className="text-ink-muted text-xs">Same-day / Scheduled Shifts</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-leaf shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-ink">Ideal For</p>
                    <p className="text-ink-muted text-xs">{service.idealFor}</p>
                  </div>
                </div>
              </div>

              <Link
                href={`/contact?service=${encodeURIComponent(service.id)}#quote`}
                className="btn-gold w-full"
              >
                <span>Get a quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 bg-mint border-t border-slate-200">
        <div className="container-x">
          <h2 className="font-heading text-2xl font-bold text-ink mb-8">
            Related Cleaning Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item, idx) => (
              <ServiceCard key={item.id} service={item} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </main>
  );
}
