import { Reveal } from "./Reveal";
import type { ReactNode } from "react";

/** Editorial page header used on inner pages. */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
  tone = "burgundy",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  children?: ReactNode;
  tone?: "burgundy" | "ivory";
}) {
  const dark = tone === "burgundy";
  return (
    <section
      className={`relative overflow-hidden pb-20 pt-36 md:pb-28 md:pt-44 ${dark ? "grain bg-burgundy text-ivory" : "bg-ivory text-charcoal"}`}
    >
      {dark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full border border-gold/20"
        />
      )}
      <div className="container relative grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <Reveal>
            <p className={`eyebrow ${dark ? "text-gold" : "text-burgundy"}`}>{eyebrow}</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className={`mt-6 text-display-lg ${dark ? "text-ivory" : "text-burgundy"}`}>{title}</h1>
          </Reveal>
        </div>
        {intro && (
          <Reveal delay={160} className="lg:col-span-4">
            <p className={`text-lg leading-relaxed ${dark ? "text-ivory/75" : "text-charcoal/70"}`}>{intro}</p>
          </Reveal>
        )}
      </div>
      {children}
    </section>
  );
}
