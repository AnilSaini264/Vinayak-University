import type { ReactNode } from "react";
import { Link, useMatches } from "@tanstack/react-router";

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24 ${className}`}>
      {children}
    </section>
  );
}

export function SectionHeader({ eyebrow, title, subtitle, center = true }: { eyebrow?: string; title: string; subtitle?: string; center?: boolean }) {
  return (
    <div className={`mb-12 ${center ? "text-center" : ""}`}>
      {eyebrow && <div className="text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">{eyebrow}</div>}
      <h2 className="text-3xl md:text-4xl font-bold text-foreground">{title}</h2>
      {subtitle && <p className={`mt-4 text-muted-foreground max-w-2xl ${center ? "mx-auto" : ""}`}>{subtitle}</p>}
    </div>
  );
}

export function Breadcrumbs() {
  const matches = useMatches();
  const current = matches.at(-1)?.pathname ?? "/";
  if (current === "/") return null;

  const label = current
    .split("/")
    .filter(Boolean)
    .at(-1)
    ?.replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <nav aria-label="Breadcrumb" className="border-b border-border bg-muted/35">
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 text-xs sm:px-6">
        <Link to="/" className="font-medium text-muted-foreground transition hover:text-primary">
          Home
        </Link>
        <span className="text-muted-foreground">/</span>
        <span className="font-semibold text-foreground">{label}</span>
      </div>
    </nav>
  );
}
