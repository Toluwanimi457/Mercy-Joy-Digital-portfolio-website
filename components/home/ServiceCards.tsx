import Link from "next/link";
import { services, priceLabel } from "@/lib/configuration/services";
import { Photo } from "@/components/shared/Photo";

/** Five numbered service cards with Learn More links, plus a "Not sure where to start?" card. */
export function ServiceCards() {
  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {services.map((s, i) => (
        <li key={s.slug}>
          <Link
            href={`/services/${s.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-ivory transition-all duration-500 ease-expo hover:-translate-y-1 hover:border-burgundy/50 hover:shadow-glow"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <div className="absolute inset-0 transition-transform duration-[1200ms] ease-expo group-hover:scale-105">
                <Photo photo={s.photo} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
              <span className="absolute left-5 top-4 font-serif text-4xl font-extrabold text-white/90">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div className="flex flex-1 flex-col p-7">
              <h3 className="font-serif text-[1.55rem] leading-tight text-charcoal">{s.footerLabel}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-charcoal/65">{s.short}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.benefits.map((b) => (
                  <li key={b} className="rounded-full border border-line px-3 py-1 text-xs text-charcoal/70">
                    {b.replace(/\.$/, "")}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex items-center justify-between pt-7">
                <span className="text-sm text-charcoal/55">{priceLabel(s)}</span>
                <span className="text-sm font-semibold text-burgundy">
                  <span className="link-line pb-0.5">Learn more</span>
                </span>
              </div>
            </div>
          </Link>
        </li>
      ))}
      <li>
        <div className="flex h-full flex-col justify-between rounded-xl bg-band p-8 text-white">
          <div>
            <h3 className="font-serif text-[1.9rem] leading-tight">Not sure where to start?</h3>
            <p className="mt-3 text-white/70">
              Tell us about your business and goals. We&apos;ll recommend the right service, or the right combination.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact?service=multiple" className="btn-light">
              Get a recommendation
            </Link>
            <Link href="/services" className="btn-ghost-light">
              Compare services
            </Link>
          </div>
        </div>
      </li>
    </ul>
  );
}
