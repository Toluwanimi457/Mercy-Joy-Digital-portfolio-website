"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";

export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <div className="divide-y divide-burgundy/10 border-y border-burgundy/10">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${base}-btn-${i}`;
        const panelId = `${base}-panel-${i}`;
        return (
          <div key={item.q}>
            <h3 className="font-sans">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-start gap-6 py-7 text-left"
              >
                <span className="mt-1.5 w-8 shrink-0 font-sans text-xs font-semibold tracking-widest text-gold-dark">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`flex-1 font-serif text-2xl leading-snug transition-colors md:text-[1.7rem] ${isOpen ? "text-burgundy" : "text-charcoal group-hover:text-burgundy"}`}
                >
                  {item.q}
                </span>
                <span
                  className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${isOpen ? "rotate-45 border-burgundy bg-burgundy text-ivory" : "border-burgundy/25 text-burgundy"}`}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} className="accordion-panel" data-open={isOpen}>
              <div>
                <p className="max-w-3xl pb-8 pl-14 pr-14 leading-relaxed text-charcoal/75">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
