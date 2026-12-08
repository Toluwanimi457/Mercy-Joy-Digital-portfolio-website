"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Faq } from "@/lib/configuration/faq";
import { Accordion } from "./Accordion";

const topics: { label: string; ids: number[] }[] = [
  { label: "All", ids: [] },
  { label: "Getting started", ids: [0, 12, 13, 14] },
  { label: "Websites", ids: [1, 2, 3, 5, 6] },
  { label: "SEO & Google", ids: [4, 7] },
  { label: "AI & automation", ids: [8, 9] },
  { label: "Images & video", ids: [10, 11] },
];

/** FAQ with topic filters and instant search. */
export function FaqExplorer({ faqs }: { faqs: Faq[] }) {
  const [topic, setTopic] = useState("All");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const t = topics.find((x) => x.label === topic)!;
    let items = t.ids.length ? t.ids.map((i) => faqs[i]).filter(Boolean) : faqs;
    const needle = q.trim().toLowerCase();
    if (needle) items = items.filter((f) => `${f.q} ${f.a}`.toLowerCase().includes(needle));
    return items;
  }, [faqs, topic, q]);

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <label htmlFor="faq-search" className="text-sm font-medium text-charcoal">
            Search questions
          </label>
          <div className="mt-2 flex items-center gap-3 border-b border-charcoal/25 focus-within:border-burgundy">
            <Search className="h-4 w-4 text-charcoal/50" aria-hidden="true" />
            <input
              id="faq-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="e.g. timeline, licensing"
              className="w-full border-0 bg-transparent py-3 text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-0"
            />
          </div>
          <div role="group" aria-label="Filter by topic" className="mt-8 flex flex-wrap gap-2 lg:flex-col lg:items-start lg:gap-1">
            {topics.map((t) => (
              <button
                key={t.label}
                type="button"
                aria-pressed={topic === t.label}
                onClick={() => setTopic(t.label)}
                className={`rounded-full px-4 py-2 text-sm transition-colors duration-300 lg:rounded-none lg:px-0 lg:py-1.5 lg:text-[0.95rem] ${
                  topic === t.label ? "bg-burgundy text-white lg:bg-transparent lg:text-burgundy" : "bg-ivory text-charcoal/65 hover:text-burgundy lg:bg-transparent"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="lg:col-span-8" aria-live="polite">
        {list.length ? (
          <Accordion key={`${topic}-${q}`} items={list} defaultOpen={q ? 0 : null} />
        ) : (
          <p className="border-t border-charcoal/15 py-10 text-charcoal/65">
            No questions match &ldquo;{q}&rdquo;. Try another word, or ask us directly using the contact form.
          </p>
        )}
      </div>
    </div>
  );
}
