import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, subtitle, children }: { eyebrow?: string; title: string; subtitle?: string; children?: ReactNode }) {
  return (
    <section className="relative bg-hero text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: "linear-gradient(90deg, transparent 0, transparent 31px, color-mix(in oklab, white 18%, transparent) 32px), linear-gradient(0deg, transparent 0, transparent 31px, color-mix(in oklab, white 12%, transparent) 32px)",
        backgroundSize: "32px 32px",
      }} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-20 md:py-28">
        {eyebrow && <div className="text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3 animate-fade-in-up">{eyebrow}</div>}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-3xl animate-fade-in-up">{title}</h1>
        {subtitle && <p className="mt-5 text-lg text-primary-foreground/80 max-w-2xl animate-fade-in-up">{subtitle}</p>}
        {children && <div className="mt-8 animate-fade-in-up">{children}</div>}
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
    </section>
  );
}
