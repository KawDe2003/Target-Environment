import React from "react";
import Image from "next/image";
import { VERIFIED_CLIENTS } from "@/lib/config";
import { BLUR_DATA_URL } from "@/lib/motion";
import Marquee from "@/components/site/motion/Marquee";

function ClientCard({ name, logo }: { name: string; logo?: string }) {
  return (
    <div className="group flex flex-col items-center justify-center p-4 rounded-xl border border-slate-200 bg-white hover:border-teal/30 transition-colors duration-200 text-center w-40 sm:w-44 shrink-0">
      <div className="relative w-24 h-12 mb-2">
        <Image
          src={logo || "/images/logo.png"}
          alt={name}
          fill
          placeholder="blur"
          blurDataURL={BLUR_DATA_URL}
          className="object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
          sizes="96px"
        />
      </div>
      <span className="text-[11px] font-medium text-ink-muted line-clamp-1">
        {name}
      </span>
    </div>
  );
}

export default function ClientLogos() {
  const staticGrid = (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {VERIFIED_CLIENTS.map((client) => (
        <ClientCard key={client.id} name={client.name} logo={client.logo} />
      ))}
    </div>
  );

  return (
    <Marquee fallbackGrid={staticGrid}>
      {VERIFIED_CLIENTS.map((client) => (
        <ClientCard key={client.id} name={client.name} logo={client.logo} />
      ))}
    </Marquee>
  );
}
