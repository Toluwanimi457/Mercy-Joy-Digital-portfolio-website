"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";

export function Accordion({ items, defaultOpen = 0 }: { items: { q: string; a: string }[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();

  return (
    <div className="border-t border-charcoal/15">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${base}-btn-${i}`;
        const panelId = `${base}-panel-${i}`;
        return (
          <div key={item.q} className="border-b border-charcoal/15">
            <h3 className="font-sans">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span
                  className={`font-serif text-[1.5rem] leading-snug transition-colors md:text-[1.75rem] ${isOpen ? "text-burgundy" : "text-charcoal group-hover:text-burgundy"}`}
                >
                  {item.q}
                </span>
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-expo ${isOpen ? "rotate-45 border-burgundy bg-burgundy text-white" : "border-charcoal/20 text-charcoal group-hover:border-burgundy"}`}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} className="accordion-panel" data-open={isOpen}>
              <div>
                <p className="max-w-3xl pb-7 pr-14 leading-relaxed text-charcoal/70">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
