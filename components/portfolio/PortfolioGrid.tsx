"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { portfolioCategories, projects, type PortfolioCategory } from "@/lib/configuration/portfolio";
import { ProjectVisual } from "./ProjectVisual";

export function PortfolioGrid() {
  const [active, setActive] = useState<PortfolioCategory | "All">("All");
  const list = useMemo(() => (active === "All" ? projects : projects.filter((p) => p.category === active)), [active]);

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="-mx-1 flex flex-wrap gap-2">
        {(["All", ...portfolioCategories] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
            className={`rounded-full border px-5 py-2.5 text-sm transition-all duration-300 ${
              active === c
                ? "border-burgundy bg-burgundy text-ivory"
                : "border-burgundy/20 text-charcoal/70 hover:border-burgundy hover:text-burgundy"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-charcoal/50" aria-live="polite">
        Showing {list.length} {list.length === 1 ? "project" : "projects"}
        {active !== "All" ? ` in ${active}` : ""}.
      </p>

      {list.length === 0 ? (
        <div className="mt-12 border border-dashed border-burgundy/25 p-12 text-center text-charcoal/60">
          Projects in this category will appear here once they are published.
        </div>
      ) : (
        <ul className="mt-12 grid gap-x-10 gap-y-20 md:grid-cols-2">
          {list.map((p, i) => (
            <li key={p.slug} className={`animate-fade-up ${i % 2 === 1 ? "md:mt-24" : ""}`} style={{ animationDelay: `${i * 70}ms` }}>
              <Link href={`/portfolio/${p.slug}`} className="group block">
                <div className="relative overflow-hidden">
                  <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                    <ProjectVisual project={p} index={i} />
                  </div>
                  {p.isDemonstration && (
                    <span className="absolute left-4 top-4 rounded-full bg-ivory/95 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-burgundy">
                      Demonstration project
                    </span>
                  )}
                  <span className="absolute bottom-4 right-4 flex h-12 w-12 translate-y-3 items-center justify-center rounded-full bg-burgundy text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
                <div className="mt-6 flex items-baseline justify-between gap-6">
                  <h3 className="font-serif text-3xl text-charcoal transition-colors group-hover:text-burgundy">{p.title}</h3>
                  <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">{p.category}</span>
                </div>
                <p className="mt-2 text-sm text-charcoal/60">{p.industry}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
