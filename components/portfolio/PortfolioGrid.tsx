"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { portfolioCategories, projects, type PortfolioCategory } from "@/lib/configuration/portfolio";
import { ProjectVisual } from "./ProjectVisual";

export function PortfolioGrid() {
  const [active, setActive] = useState<PortfolioCategory | "All">("All");
  const list = useMemo(() => (active === "All" ? projects : projects.filter((p) => p.category === active)), [active]);
  const count = (c: PortfolioCategory | "All") => (c === "All" ? projects.length : projects.filter((p) => p.category === c).length);

  return (
    <div>
      <div role="group" aria-label="Filter projects by service" className="flex flex-wrap gap-x-8 gap-y-3 border-b border-line pb-5">
        {(["All", ...portfolioCategories] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
            className={`relative pb-1 text-[0.95rem] transition-colors duration-300 ${
              active === c ? "text-burgundy" : "text-charcoal/60 hover:text-charcoal"
            }`}
          >
            {c}
            <sup className="ml-1 text-[0.65rem] text-charcoal/45">{count(c)}</sup>
            <span
              aria-hidden="true"
              className={`absolute -bottom-[21px] left-0 h-px bg-burgundy transition-all duration-500 ease-expo ${active === c ? "w-full" : "w-0"}`}
            />
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <p className="py-20 text-center text-charcoal/60">Projects in this category will appear here once they&apos;re published.</p>
      ) : (
        <ul className="mt-14 grid gap-x-10 gap-y-20 md:grid-cols-2">
          {list.map((p, i) => (
            <li key={p.slug} className={`animate-fade-up ${i % 2 === 1 ? "md:mt-32" : ""}`} style={{ animationDelay: `${(i % 4) * 70}ms` }}>
              <Link href={`/portfolio/${p.slug}`} data-cursor="View" className="group block">
                <div className="overflow-hidden">
                  <div className="transition-transform duration-[1200ms] ease-expo group-hover:scale-[1.04]">
                    <ProjectVisual project={p} />
                  </div>
                </div>
                <div className="mt-6 flex items-start justify-between gap-6">
                  <div>
                    <h3 className="font-serif text-[2rem] leading-tight text-charcoal transition-colors group-hover:text-burgundy">{p.title}</h3>
                    <p className="mt-1 text-sm text-charcoal/60">
                      {p.category}, {p.industry.replace(" (concept)", "")}
                    </p>
                  </div>
                  {p.isDemonstration && <span className="mt-2 shrink-0 text-xs text-charcoal/50">Concept</span>}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
