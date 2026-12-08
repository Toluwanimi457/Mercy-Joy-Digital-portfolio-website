"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { services } from "@/lib/configuration/services";
import { Photo } from "@/components/shared/Photo";
import { Magnetic } from "@/components/motion/Magnetic";

/**
 * Home hero: an interactive index of the five services. Hovering, focusing
 * or tapping a service swaps the large photograph. Until the visitor
 * interacts, it cycles slowly through the services once per few seconds.
 */
export function Hero() {
  const [active, setActive] = useState(0);
  const touched = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!touched.current) setActive((a) => (a + 1) % services.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, []);

  const pick = (i: number) => {
    touched.current = true;
    setActive(i);
  };

  const lines = ["Creative digital", "solutions for businesses", "ready to grow."];

  return (
    <section className="relative overflow-hidden bg-base pb-16 pt-[104px] md:pb-24 md:pt-[128px]">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-[#3d5afe] opacity-[0.16] blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-1/3 h-[460px] w-[460px] rounded-full bg-[#7c4dff] opacity-[0.14] blur-[120px]" />
      <div className="container relative grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7 lg:pt-8">
          <p className="kicker mb-6 animate-fade-up">Digital solutions for businesses worldwide</p>
          <h1 className="text-display-xl text-charcoal">
            {lines.map((l, i) => (
              <span key={l} className="line-mask">
                <span className="text-gradient" style={{ ["--d" as string]: `${120 + i * 110}ms` }}>{l}</span>
              </span>
            ))}
          </h1>
          <p className="mt-8 max-w-xl text-lede text-charcoal/70 animate-fade-up [animation-delay:500ms]">
            Mercy Joy Digital designs websites, improves search visibility and connects the tools behind your business,
            so more of the right people find you and every enquiry gets answered.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up [animation-delay:620ms]">
            <Magnetic>
              <Link href="/services" className="btn-primary !px-8 !py-4">
                Explore Our Services
              </Link>
            </Magnetic>
            <Link href="/portfolio" className="btn-ghost !px-8 !py-4">
              View Our Portfolio
            </Link>
          </div>

          <ul className="mt-14 border-t border-line animate-fade-up [animation-delay:740ms]" aria-label="Our services">
            {services.map((s, i) => (
              <li key={s.slug} className="border-b border-line">
                <Link
                  href={`/services/${s.slug}`}
                  onMouseEnter={() => pick(i)}
                  onFocus={() => pick(i)}
                  className="group flex items-baseline justify-between gap-6 py-4"
                >
                  <span
                    className={`font-serif text-[1.65rem] leading-tight transition-colors duration-300 md:text-[1.9rem] ${
                      active === i ? "text-burgundy" : "text-charcoal/45 group-hover:text-charcoal"
                    }`}
                  >
                    {s.title.replace(" (GMB)", "").replace(" (SEO)", "")}
                  </span>
                  <span
                    className={`hidden max-w-[16rem] text-right text-sm leading-snug text-charcoal/60 transition-opacity duration-300 md:block ${
                      active === i ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    {s.short}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-ivory lg:sticky lg:top-[110px]">
            {services.map((s, i) => (
              <div
                key={s.slug}
                aria-hidden={active !== i}
                className={`absolute inset-0 transition-[opacity,transform] duration-[1200ms] ease-expo ${
                  active === i ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
                }`}
              >
                <Photo photo={s.photo} priority={i === 0} sizes="(min-width: 1024px) 40vw, 100vw" />
              </div>
            ))}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-6 pt-20 text-white">
              <p className="font-serif text-2xl leading-tight">{services[active].title.replace(" (GMB)", "").replace(" (SEO)", "")}</p>
              <p className="mt-1 text-sm text-white/80">{services[active].kicker}</p>
            </div>
            <div className="absolute right-5 top-5 flex gap-1.5" aria-hidden="true">
              {services.map((s, i) => (
                <span key={s.slug} className={`h-1 rounded-full bg-base transition-all duration-500 ${active === i ? "w-6 opacity-100" : "w-1.5 opacity-50"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
