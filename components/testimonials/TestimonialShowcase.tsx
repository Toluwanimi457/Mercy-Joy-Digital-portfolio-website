"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import type { Testimonial } from "@/lib/configuration/site";

/** Elegant slider for genuine testimonials (only rendered when real testimonials exist). */
export function TestimonialShowcase({ items }: { items: Testimonial[] }) {
  const [i, setI] = useState(0);
  const t = items[i];
  const go = (d: number) => setI((v) => (v + d + items.length) % items.length);

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-9">
        <Quote className="h-12 w-12 text-gold" aria-hidden="true" />
        <figure key={i} className="animate-fade-up">
          <blockquote className="mt-6 font-serif text-3xl leading-snug text-burgundy md:text-[2.6rem]">
            &ldquo;{t.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-10 flex items-center gap-4">
            {t.photo && (
              <Image src={t.photo} alt={t.clientName ? `Photo of ${t.clientName}` : "Client photo"} width={56} height={56} className="h-14 w-14 rounded-full object-cover" />
            )}
            <div>
              {t.clientName && <p className="font-semibold text-charcoal">{t.clientName}</p>}
              <p className="text-sm text-charcoal/60">
                {[t.role, t.company].filter(Boolean).join(", ")}
                {(t.role || t.company) && " · "}
                {t.projectCategory}
              </p>
            </div>
          </figcaption>
        </figure>
      </div>
      {items.length > 1 && (
        <div className="flex items-center gap-4 lg:col-span-3 lg:justify-end">
          <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="flex h-12 w-12 items-center justify-center rounded-full border border-burgundy/25 text-burgundy hover:bg-burgundy hover:text-ivory">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="text-sm tabular-nums text-charcoal/60">
            {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
          <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="flex h-12 w-12 items-center justify-center rounded-full border border-burgundy/25 text-burgundy hover:bg-burgundy hover:text-ivory">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
