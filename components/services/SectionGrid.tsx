import type { Section } from "@/lib/configuration/service-content";

/** Service topics as an editorial grid. Sections with bullet points get wider blocks. */
export function SectionGrid({ sections }: { sections: Section[] }) {
  const wide = sections.some((s) => s.points?.length);
  return (
    <div className={`grid border-l border-t border-line ${wide ? "md:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
      {sections.map((s) => (
        <article key={s.title} className="group border-b border-r border-line p-8 transition-colors duration-500 hover:bg-ivory md:p-10">
          <h3 className="font-serif text-[1.75rem] leading-tight text-charcoal transition-colors duration-300 group-hover:text-burgundy">{s.title}</h3>
          <p className="mt-3 text-[0.97rem] leading-relaxed text-charcoal/65">{s.body}</p>
          {s.points && (
            <ul className="mt-6 space-y-2">
              {s.points.map((p) => (
                <li key={p} className="flex gap-3 text-[0.95rem] text-charcoal/80">
                  <span className="mt-[0.7em] h-px w-3 shrink-0 bg-gold-dark" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </div>
  );
}
