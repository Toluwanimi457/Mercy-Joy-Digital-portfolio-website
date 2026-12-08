"use client";

import Link from "next/link";
import { useState } from "react";
import { Plus } from "lucide-react";
import { priceLabel, services } from "@/lib/configuration/services";
import { Photo } from "@/components/shared/Photo";

/** Expandable service rows: title, one-line summary and starting price; opens to show what's included. */
export function ServicesIndex() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-t border-charcoal/15">
      {services.map((s, i) => {
        const isOpen = open === i;
        const id = `svc-${s.slug}`;
        return (
          <div key={s.slug} className="border-b border-charcoal/15">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group grid w-full grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-7 text-left md:grid-cols-[1.3fr_1fr_auto_auto] md:py-9"
              >
                <span className={`font-serif text-[2rem] leading-tight transition-colors duration-300 md:text-[2.6rem] ${isOpen ? "text-burgundy" : "text-charcoal group-hover:text-burgundy"}`}>
                  {s.title.replace(" (GMB)", "").replace(" (SEO)", "")}
                </span>
                <span className="col-span-2 row-start-2 max-w-md font-sans text-[0.95rem] text-charcoal/65 md:col-span-1 md:row-start-auto">
                  {s.short}
                </span>
                <span className="hidden whitespace-nowrap font-sans text-sm text-charcoal/70 md:block">{priceLabel(s)}</span>
                <span
                  className={`col-start-2 row-start-1 flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-500 ease-expo md:col-start-auto ${
                    isOpen ? "rotate-45 border-burgundy bg-burgundy text-white" : "border-charcoal/20 text-charcoal group-hover:border-burgundy"
                  }`}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div id={id} role="region" className="accordion-panel" data-open={isOpen}>
              <div>
                <div className="grid gap-10 pb-12 md:grid-cols-12">
                  <div className="relative aspect-[4/3] overflow-hidden md:col-span-5">
                    <Photo photo={s.photo} sizes="(min-width: 768px) 40vw, 100vw" />
                  </div>
                  <div className="md:col-span-6 md:col-start-7">
                    <p className="text-lede text-charcoal/75">{s.description}</p>
                    <ul className="mt-6 grid gap-x-8 gap-y-2 text-[0.95rem] text-charcoal/75 sm:grid-cols-2">
                      {s.includes.map((x) => (
                        <li key={x} className="flex gap-3">
                          <span className="mt-[0.6em] h-px w-3 shrink-0 bg-gold-dark" aria-hidden="true" />
                          {x}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 text-sm text-charcoal/60 md:hidden">{priceLabel(s)}</p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Link href={`/contact?service=${s.slug}`} className="btn-primary">
                        Enquire about this
                      </Link>
                      <Link href={`/services/${s.slug}`} className="btn-ghost">
                        Full details
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
