import { Globe2 } from "lucide-react";
import { siteConfig } from "@/lib/configuration/site";

/** Countries and regions served, with flags. Controlled by siteConfig.areasServed. */
export function AreasServed() {
  const { show, items } = siteConfig.areasServed;
  if (!show) return null;
  return (
    <section className="border-y border-line bg-ivory py-20" aria-labelledby="areas-heading">
      <div className="container grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-4">
          <h2 id="areas-heading" className="text-display-md text-charcoal">
            Working with businesses worldwide
          </h2>
          <p className="mt-3 text-charcoal/65">Everything runs remotely, so we can support you wherever you&apos;re based.</p>
        </div>
        <ul className="flex flex-wrap gap-3 lg:col-span-8">
          {items.map((a) => (
            <li key={a.name} className="flex items-center gap-3 rounded-full border border-line bg-base px-5 py-3 text-charcoal">
              {a.flag ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`https://flagcdn.com/${a.flag}.svg`} alt="" width={24} height={16} className="h-4 w-6 rounded-[2px] object-cover" loading="lazy" />
              ) : (
                <Globe2 className="h-4 w-4 text-burgundy" aria-hidden="true" />
              )}
              {a.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
