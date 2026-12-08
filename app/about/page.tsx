import React from "react";
import type { Metadata } from "next";
import { ShieldCheck, Users, Leaf, Award } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import PageHeader from "@/components/site/PageHeader";
import CTABand from "@/components/site/CTABand";

export const metadata: Metadata = {
  title: "About Us & Leadership",
  description: `Established in ${SITE_CONFIG.establishedYear}, ${SITE_CONFIG.name} is led by 550+ permanent staff from our Grandpass, Colombo 14 headquarters.`,
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Police-Vetted Permanent Staff",
    desc: "Every cleaner is a full-time, uniformed employee with verified background clearance—never casual daily hires.",
  },
  {
    icon: Award,
    title: "Hospital & Airport Grade",
    desc: "Proven operational standards across Bandaranaike International Airport, state hospitals, and ministries.",
  },
  {
    icon: Leaf,
    title: "Eco-Safe Formulations",
    desc: "Biodegradable, non-toxic cleaning agents safe for patients, children, pets, and sensitive surfaces.",
  },
  {
    icon: Users,
    title: "24/7 Supervised Shifts",
    desc: "Dedicated site supervisors and mobile response teams dispatched from our Colombo 14 headquarters.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        eyebrow={`Established ${SITE_CONFIG.establishedYear}`}
        title="About Target Environmental Services"
        description={SITE_CONFIG.vision}
      />

      <section className="py-16 bg-white">
        <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-heading text-2xl font-bold text-ink">
              27+ Years of Institutional Facility Care
            </h2>
            <p className="text-base text-ink-muted leading-relaxed">
              Founded in {SITE_CONFIG.establishedYear} in Grandpass, Colombo 14, {SITE_CONFIG.legalName} has grown into one of Sri Lanka&apos;s most trusted environmental and janitorial service providers.
            </p>
            <div className="rounded-2xl bg-mint p-6 border border-slate-200 space-y-3">
              <div>
                <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-teal">
                  Our Vision
                </h3>
                <p className="text-sm text-ink mt-1">{SITE_CONFIG.vision}</p>
              </div>
              <div className="pt-3 border-t border-slate-200/70">
                <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-teal">
                  Our Mission
                </h3>
                <p className="text-sm text-ink mt-1">{SITE_CONFIG.mission}</p>
              </div>
            </div>
          </div>

          {/* Founder Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-leaf">
                Leadership
              </p>
              <h3 className="font-heading text-xl font-bold text-ink">
                {SITE_CONFIG.founder.name}
              </h3>
              <p className="text-sm font-semibold text-teal">
                {SITE_CONFIG.founder.role}
              </p>
              <p className="text-sm text-ink-muted leading-relaxed pt-2">
                {SITE_CONFIG.founder.bio}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-mint border-t border-slate-200">
        <div className="container-x">
          <h2 className="font-heading text-2xl font-bold text-ink mb-8">
            Core Operational Standards
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-2xl bg-white p-6 border border-slate-200 space-y-3"
                >
                  <Icon className="w-6 h-6 text-teal" aria-hidden="true" />
                  <h3 className="font-heading text-base font-bold text-ink">
                    {val.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTABand />
    </main>
  );
}
