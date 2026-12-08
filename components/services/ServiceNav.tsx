"use client";

import { useEffect, useState } from "react";

/** Sticky in-page menu that highlights the service section currently in view. */
export function ServiceNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="Services on this page" className="lg:sticky lg:top-28">
      <ul className="flex gap-2 overflow-x-auto pb-2 lg:block lg:space-y-1 lg:overflow-visible lg:pb-0">
        {items.map((i) => (
          <li key={i.id} className="shrink-0">
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? "true" : undefined}
              className={`flex items-center gap-3 rounded-full px-4 py-2 text-sm transition-colors duration-300 lg:rounded-none lg:px-0 lg:py-2.5 lg:text-[0.95rem] ${
                active === i.id ? "bg-burgundy text-white lg:bg-transparent lg:text-burgundy" : "bg-ivory text-charcoal/65 hover:text-burgundy lg:bg-transparent"
              }`}
            >
              <span
                aria-hidden="true"
                className={`hidden h-px bg-burgundy transition-all duration-500 ease-expo lg:block ${active === i.id ? "w-8" : "w-3 opacity-30"}`}
              />
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
