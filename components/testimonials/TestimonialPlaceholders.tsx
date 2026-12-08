import { Quote } from "lucide-react";
import { services } from "@/lib/configuration/services";

/**
 * Clearly labelled placeholder slots shown while no genuine testimonials
 * have been added. These are NOT reviews and are never presented as such.
 */
export function TestimonialPlaceholders({ count = 3, compact = false }: { count?: number; compact?: boolean }) {
  return (
    <ul className={`grid gap-6 ${compact ? "md:grid-cols-3" : "md:grid-cols-2 lg:grid-cols-3"}`}>
      {Array.from({ length: count }).map((_, i) => (
        <li
          key={i}
          className={`relative flex flex-col border border-dashed border-burgundy/25 bg-white/50 p-8 ${i === 1 && !compact ? "lg:translate-y-10" : ""}`}
        >
          <span className="absolute right-4 top-4 rounded-full bg-rose-light px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-burgundy">
            Placeholder
          </span>
          <Quote className="h-8 w-8 text-gold/70" aria-hidden="true" />
          <p className="mt-5 flex-1 font-serif text-xl leading-snug text-charcoal/45">
            Client testimonial slot {i + 1}. A genuine, approved testimonial will appear here.
          </p>
          <div className="mt-8 border-t border-burgundy/10 pt-4 text-sm text-charcoal/45">
            <p>Client name — shown only with permission</p>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-gold-dark">{services[i % services.length].footerLabel}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
