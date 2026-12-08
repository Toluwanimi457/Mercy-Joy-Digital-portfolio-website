"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

/**
 * Lightweight scroll-reveal using IntersectionObserver + CSS transitions.
 * Chosen over a full animation library to keep the JS bundle small.
 * Content is visible without JavaScript and honours prefers-reduced-motion
 * (see globals.css).
 */
export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  mask = false,
  className = "",
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  mask?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-visible");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`${mask ? "reveal-mask" : "reveal"} ${className}`}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
