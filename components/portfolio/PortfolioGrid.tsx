"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { projectHost, projectIndustries, projects } from "@/lib/configuration/portfolio";
import { ProjectVisual } from "./ProjectVisual";

export function PortfolioGrid() {
  const industries = projectIndustries();
  const [active, setActive] = useState<string>("All");
  const list = useMemo(() => (active === "All" ? projects : projects.filter((p) => p.industry === active)), [active]);
  const count = (c: string) => (c === "All" ? projects.length : projects.filter((p) => p.industry === c).length);

  return (
    <div>
      <div role="group" aria-label="Filter projects by industry" className="flex flex-wrap gap-x-8 gap-y-3 border-b border-line pb-5">
        {["All", ...industries].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
            className={`relative pb-1 text-[0.95rem] transition-colors duration-300 ${active === c ? "text-burgundy" : "text-charcoal/60 hover:text-charcoal"}`}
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

      <ul className="mt-14 grid gap-x-10 gap-y-20 md:grid-cols-2">
        {list.map((p, i) => (
          <li key={p.slug} className={`animate-fade-up ${i % 2 === 1 ? "md:mt-28" : ""}`} style={{ animationDelay: `${(i % 4) * 70}ms` }}>
            <Link href={`/portfolio/${p.slug}`} data-cursor="View" className="group block">
              <div className="transition-transform duration-[900ms] ease-expo group-hover:-translate-y-1.5">
                <ProjectVisual project={p} />
              </div>
            </Link>
            <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="font-serif text-[2rem] leading-tight text-charcoal">
                  <Link href={`/portfolio/${p.slug}`} className="transition-colors hover:text-burgundy">
                    {p.title}
                  </Link>
                </h3>
                <p className="mt-1 text-sm text-charcoal/60">
                  {p.industry}, {p.location}
                </p>
              </div>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-5 !py-2.5 text-sm">
                View project<span className="sr-only"> {projectHost(p)} (opens in a new tab)</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
