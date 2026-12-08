"use client";

import { useEffect, useRef, useState } from "react";
import { processSteps } from "@/lib/configuration/process";


/** Process steps with a progress line that fills as you scroll; the current step is highlighted. */
export function ProcessSteps() {
  const ref = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const mid = window.innerHeight * 0.55;
      setProgress(Math.min(1, Math.max(0, (mid - r.top) / r.height)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const current = Math.min(processSteps.length - 1, Math.floor(progress * processSteps.length));

  return (
    <ol ref={ref} className="relative">
      <span aria-hidden="true" className="absolute bottom-0 left-[1.15rem] top-0 w-px bg-white/15" />
      <span
        aria-hidden="true"
        className="absolute left-[1.15rem] top-0 w-px bg-gold transition-[height] duration-200"
        style={{ height: `${progress * 100}%` }}
      />
      {processSteps.map((s, i) => (
        <li key={s.t} className="relative grid grid-cols-[2.3rem_1fr] gap-6 pb-14 last:pb-0">
          <span
            className={`relative z-10 flex h-[2.3rem] w-[2.3rem] items-center justify-center rounded-full border text-sm transition-colors duration-500 ${
              i <= current ? "border-gold bg-gold text-charcoal" : "border-white/25 bg-burgundy text-white/60"
            }`}
          >
            {i + 1}
          </span>
          <div className={`transition-opacity duration-500 ${i <= current ? "opacity-100" : "opacity-45"}`}>
            <h3 className="font-serif text-[2.2rem] leading-tight text-white">{s.t}</h3>
            <p className="mt-2 max-w-md text-white/70">{s.d}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
