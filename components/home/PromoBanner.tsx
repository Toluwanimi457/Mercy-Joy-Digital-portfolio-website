import Link from "next/link";
import { siteConfig } from "@/lib/configuration/site";

/** Optional offer banner. Hidden unless siteConfig.promo.enabled and text are set. */
export function PromoBanner() {
  const { promo } = siteConfig;
  if (!promo.enabled || !promo.text) return null;
  return (
    <section aria-label="Current offer" className="bg-band">
      <div className="container flex flex-col items-start justify-between gap-4 py-8 md:flex-row md:items-center">
        <p className="font-serif text-2xl text-white md:text-3xl">{promo.text}</p>
        {promo.cta && (
          <Link href={promo.href} className="btn-light shrink-0">
            {promo.cta}
          </Link>
        )}
      </div>
    </section>
  );
}
