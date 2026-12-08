import Image from "next/image";
import { Quote, Star } from "lucide-react";
import type { Testimonial } from "@/lib/configuration/site";
import { Reveal } from "@/components/shared/Reveal";

/**
 * Editorial testimonial layout: the first item is a large featured card in
 * deep plum; the rest sit in warm-ivory cards in a balanced grid (one column
 * on mobile). When `areExamples` is true every card is labelled as example
 * copy and no names, companies or photos are shown.
 */
export function TestimonialGrid({
  items,
  areExamples,
  limit,
}: {
  items: Testimonial[];
  areExamples: boolean;
  limit?: number;
}) {
  const list = typeof limit === "number" ? items.slice(0, limit) : items;
  if (list.length === 0) return null;
  const [featured, ...rest] = list;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <Reveal className="lg:col-span-5 lg:row-span-2">
        <figure className="relative flex h-full flex-col justify-between overflow-hidden bg-band p-8 text-white md:p-12">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-gold/25" />
          <div className="relative">
            <div className="flex items-center justify-between gap-4">
              <Quote className="h-10 w-10 text-gold" aria-hidden="true" />
              {areExamples && <ExampleTag dark />}
            </div>
            {featured.heading && (
              <p className="mt-8 font-serif text-3xl leading-snug text-white md:text-4xl">{featured.heading}</p>
            )}
            <blockquote className="mt-6 text-lg leading-relaxed text-white/80">&ldquo;{featured.quote}&rdquo;</blockquote>
          </div>
          <figcaption className="relative mt-10 border-t border-ivory/15 pt-6">
            <Attribution t={featured} dark areExample={areExamples} />
          </figcaption>
        </figure>
      </Reveal>

      <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7 lg:row-span-2">
        {rest.map((t, i) => (
          <Reveal key={i} delay={(i % 2) * 80} className={rest.length % 2 === 1 && i === rest.length - 1 ? "sm:col-span-2" : ""}>
            <figure className="group flex h-full flex-col justify-between bg-ivory p-7 transition-colors duration-500 hover:bg-rose-light/60">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <Quote className="h-6 w-6 text-gold-dark transition-transform duration-500 group-hover:scale-110" aria-hidden="true" />
                  {areExamples && <ExampleTag />}
                </div>
                {t.heading && <p className="mt-5 font-serif text-2xl leading-snug text-burgundy">{t.heading}</p>}
                <blockquote className="mt-3 text-[0.95rem] leading-relaxed text-charcoal/75">&ldquo;{t.quote}&rdquo;</blockquote>
              </div>
              <figcaption className="mt-6 border-t border-burgundy/10 pt-4">
                <Attribution t={t} areExample={areExamples} />
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function ExampleTag({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
        dark ? "bg-ivory/10 text-white/80" : "bg-rose-light text-burgundy"
      }`}
    >
      Example
    </span>
  );
}

function Attribution({ t, dark = false, areExample }: { t: Testimonial; dark?: boolean; areExample: boolean }) {
  const sub = dark ? "text-gold" : "text-gold-dark";
  if (areExample) {
    return <p className={`text-sm ${sub}`}>{t.projectCategory}</p>;
  }
  return (
    <div className="flex items-center gap-3">
      {t.rating ? (
        <span className="sr-only">{`Rated ${t.rating} out of 5`}</span>
      ) : null}
      {t.photo && (
        <Image
          src={t.photo}
          alt={t.clientName ? `Photo of ${t.clientName}` : "Client photo"}
          width={44}
          height={44}
          className="h-11 w-11 rounded-full object-cover"
        />
      )}
      <div>
        {t.rating ? (
          <span className="mb-1 flex gap-0.5" aria-hidden="true">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star key={n} className={`h-3.5 w-3.5 ${n <= t.rating! ? "fill-[#ffc54d] text-[#ffc54d]" : "text-white/20"}`} />
            ))}
          </span>
        ) : null}
        {t.clientName && <p className={`font-semibold ${dark ? "text-white" : "text-charcoal"}`}>{t.clientName}</p>}
        {(t.role || t.company) && (
          <p className={`text-sm ${dark ? "text-white/65" : "text-charcoal/60"}`}>{[t.role, t.company].filter(Boolean).join(", ")}</p>
        )}
        <p className={`mt-1 text-sm ${sub}`}>{t.projectCategory}</p>
      </div>
    </div>
  );
}

/** Notice shown above example testimonials so visitors know they are not client reviews. */
export function ExampleNotice({ className = "" }: { className?: string }) {
  return (
    <p className={`max-w-3xl border-l-2 border-gold bg-ivory px-5 py-4 text-sm leading-relaxed text-charcoal/75 ${className}`}>
      <strong className="text-charcoal">About these testimonials:</strong> the quotes below are example copy showing
      the kind of experience we aim to give every client. They are not reviews from named clients. Genuine client
      testimonials will replace them, published only with each client&apos;s permission.
    </p>
  );
}
