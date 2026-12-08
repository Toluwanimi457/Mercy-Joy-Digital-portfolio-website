"use client";

import Link from "next/link";
import { useRef, type PointerEvent } from "react";
import { projects } from "@/lib/configuration/portfolio";
import { ProjectVisual } from "@/components/portfolio/ProjectVisual";

/** Horizontal, drag-to-scroll strip of projects (native scroll + snap on touch). */
export function WorkRail() {
  const ref = useRef<HTMLUListElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });

  const onDown = (e: PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    drag.current = { down: true, x: e.clientX, left: ref.current.scrollLeft, moved: false };
  };
  const onMove = (e: PointerEvent<HTMLUListElement>) => {
    if (!drag.current.down || !ref.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    ref.current.scrollLeft = drag.current.left - dx;
  };
  const onUp = () => {
    drag.current.down = false;
  };

  return (
    <ul
      ref={ref}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerLeave={onUp}
      onClickCapture={(e) => {
        if (drag.current.moved) {
          e.preventDefault();
          e.stopPropagation();
          drag.current.moved = false;
        }
      }}
      className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 pl-5 pr-5 [scrollbar-width:none] md:snap-none md:gap-8 md:pl-10 xl:pl-14 [&::-webkit-scrollbar]:hidden"
      aria-label="Selected work"
    >
      {projects.map((p) => (
        <li key={p.slug} className="w-[82vw] shrink-0 snap-start select-none sm:w-[56vw] lg:w-[38vw]">
          <Link href={`/portfolio/${p.slug}`} data-cursor="View" draggable={false} className="group block">
            <div className="overflow-hidden">
              <div className="transition-transform duration-[1200ms] ease-expo group-hover:scale-[1.04]">
                <ProjectVisual project={p} sizes="(min-width: 1024px) 38vw, 82vw" />
              </div>
            </div>
            <div className="mt-5 flex items-start justify-between gap-6">
              <div>
                <h3 className="font-serif text-[1.8rem] leading-tight text-charcoal transition-colors group-hover:text-burgundy">{p.title}</h3>
                <p className="mt-1 text-sm text-charcoal/60">{p.category}</p>
              </div>
              {p.isDemonstration && <span className="mt-2 shrink-0 text-xs text-charcoal/50">Concept</span>}
            </div>
          </Link>
        </li>
      ))}
      <li className="w-6 shrink-0" aria-hidden="true" />
    </ul>
  );
}
