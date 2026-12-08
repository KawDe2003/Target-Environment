import React from "react";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export default function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="bg-mint border-b border-slate-200 py-12 sm:py-16">
      <div className="container-x max-w-3xl">
        {eyebrow && (
          <p className="text-xs font-bold uppercase tracking-widest text-leaf mb-2">
            {eyebrow}
          </p>
        )}
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-ink leading-tight">
          {title}
        </h1>
        {description && (
          <p className="mt-3 text-base text-ink-muted leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
