import type { ReactNode } from "react";
import { siteConfig } from "@/lib/configuration/site";

export function LegalLayout({
  title,
  toc,
  children,
}: {
  title: string;
  toc: { id: string; label: string }[];
  children: ReactNode;
}) {
  return (
    <>
      <section className="border-b border-burgundy/10 bg-ivory pb-14 pt-36 md:pt-44">
        <div className="container">
          <p className="eyebrow text-burgundy">Legal</p>
          <h1 className="mt-6 text-display-lg text-burgundy">{title}</h1>
          <p className="mt-6 text-sm text-charcoal/60">Last updated: {siteConfig.legalLastUpdated}</p>
          <p className="mt-6 max-w-3xl border-l-2 border-gold bg-rose-light/50 px-5 py-4 text-sm leading-relaxed text-charcoal/80">
            <strong>Draft for review.</strong> This document is a template prepared for {siteConfig.name}. Items in{" "}
            <span className="placeholder-tag">[brackets]</span> must be completed, and the full document should be
            reviewed and approved by the business owner or a qualified legal professional before publication.
          </p>
        </div>
      </section>
      <div className="container grid gap-12 py-16 lg:grid-cols-12 md:py-20">
        <nav aria-label="Contents" className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50">Contents</p>
            <ol className="mt-4 space-y-2 text-sm">
              {toc.map((t, i) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="text-charcoal/65 hover:text-burgundy">
                    {i + 1}. {t.label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>
        <article className="prose-legal max-w-3xl lg:col-span-8 lg:col-start-5">{children}</article>
      </div>
    </>
  );
}

export function P({ children }: { children: ReactNode }) {
  return <span className="placeholder-tag">{children}</span>;
}
