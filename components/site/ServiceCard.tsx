import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { ServiceItem } from "@/lib/config";
import { BLUR_DATA_URL, STAGGER } from "@/lib/motion";
import MaskReveal from "@/components/site/motion/MaskReveal";

interface ServiceCardProps {
  service: ServiceItem;
  index?: number;
}

export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  return (
    <MaskReveal inView delay={index * STAGGER.serviceCard} className="h-full">
      <Link
        href={`/services/${service.id}`}
        className="group h-full flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-teal/40 hover:shadow-md hover:-translate-y-[3px] transition-all duration-[700ms] group-hover:duration-[500ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
      >
        <div className="relative h-48 w-full bg-mint overflow-hidden">
          <Image
            src={service.image || "/images/hero-slide-1.jpg"}
            alt={service.title}
            fill
            placeholder="blur"
            blurDataURL={BLUR_DATA_URL}
            className="object-cover group-hover:scale-[1.04] transition-transform duration-[700ms] group-hover:duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        <div className="p-6 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-leaf">
              {service.idealFor}
            </p>
            <h3 className="font-heading text-lg font-bold text-ink group-hover:text-teal transition-colors duration-200">
              {service.title}
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed line-clamp-3">
              {service.shortDesc}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal">
            <span>{service.startingPrice}</span>
            <span className="inline-flex items-center gap-1">
              <span>View details</span>
              <ArrowRight
                className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </Link>
    </MaskReveal>
  );
}
