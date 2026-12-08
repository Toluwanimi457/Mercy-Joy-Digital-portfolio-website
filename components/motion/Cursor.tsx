"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Custom cursor for mouse users: a small plum dot that trails the pointer,
 * grows over links and shows a label over elements with data-cursor="View".
 * Not rendered on touch devices or for reduced-motion users.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [state, setState] = useState<"idle" | "link" | "label" | "hidden">("hidden");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    let x = -100,
      y = -100,
      cx = -100,
      cy = -100,
      frame = 0;
    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      if (ref.current) ref.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as HTMLElement;
      const labelled = t.closest("[data-cursor]") as HTMLElement | null;
      if (labelled) {
        setLabel(labelled.dataset.cursor || "");
        setState("label");
      } else if (t.closest("a, button, [role='button'], label, summary")) {
        setState("link");
      } else if (t.closest("input, textarea, select")) {
        setState("hidden");
      } else {
        setState("idle");
      }
    };
    const onLeave = () => setState("hidden");
    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  if (!enabled) return null;

  const size = state === "label" ? 84 : state === "link" ? 44 : 10;
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[100]">
      <div
        className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[0.8rem] font-semibold text-white transition-[width,height,background-color,opacity] duration-300 ease-expo ${
          state === "link" ? "bg-burgundy/15 ring-1 ring-burgundy/40" : "bg-burgundy"
        } ${state === "hidden" ? "opacity-0" : "opacity-100"}`}
        style={{ width: size, height: size }}
      >
        {state === "label" ? label : null}
      </div>
    </div>
  );
}
