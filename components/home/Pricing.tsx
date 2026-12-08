"use client";

import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import { availableCurrencies, plans, type Currency } from "@/lib/configuration/pricing";

/** Three pricing plans with a currency switch. Renders nothing until prices are configured. */
export function Pricing() {
  const currencies = availableCurrencies();
  const [cur, setCur] = useState<Currency>(currencies[0] ?? "USD");
  if (currencies.length === 0) return null;

  return (
    <section id="pricing" className="scroll-mt-24 bg-base py-28 md:py-36" aria-labelledby="pricing-plans-heading">
      <div className="container">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h2 id="pricing-plans-heading" className="text-display-lg text-charcoal">
              Website packages
            </h2>
            <p className="mt-4 max-w-lg text-charcoal/65">Clear starting prices. Every project is confirmed in a written proposal.</p>
          </div>
          {currencies.length > 1 && (
            <div role="group" aria-label="Currency" className="inline-flex rounded-full border border-line bg-ivory p-1">
              {currencies.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={cur === c}
                  onClick={() => setCur(c)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-300 ${cur === c ? "bg-burgundy text-white" : "text-charcoal/70 hover:text-charcoal"}`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>

        <ul className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <li
              key={p.name}
              className={`relative flex flex-col rounded-2xl border p-8 md:p-10 ${p.popular ? "border-burgundy/60 bg-band shadow-glow" : "border-line bg-ivory"}`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-8 rounded-full bg-burgundy px-3 py-1 text-xs font-semibold text-white">Most popular</span>
              )}
              <h3 className="font-serif text-[1.7rem] text-charcoal">{p.name}</h3>
              <p className="mt-1 text-sm text-charcoal/60">{p.tagline}</p>
              <p className="mt-8 font-serif text-[3rem] leading-none text-charcoal">{p.prices[cur] || "Custom"}</p>
              <p className="mt-2 text-sm text-charcoal/55">{p.prices[cur] ? `Starting price, ${p.unit}` : "Quoted on request"}</p>
              <ul className="mt-8 space-y-3 border-t border-line pt-8">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3 text-[0.95rem] text-charcoal/80">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-burgundy" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href={`/contact?service=website-design-development&platform=${encodeURIComponent(`${p.name} package`)}`}
                className={`mt-10 ${p.popular ? "btn-primary" : "btn-ghost"}`}
              >
                Choose {p.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
