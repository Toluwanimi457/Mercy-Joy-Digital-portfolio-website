import Link from "next/link";
import { priceLabel, services } from "@/lib/configuration/services";
import { siteConfig } from "@/lib/configuration/site";
import { pageMetadata } from "@/lib/configuration/seo";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { CtaBand } from "@/components/shared/CtaBand";
import { ServiceVisual } from "@/components/services/ServiceVisual";
import { ServiceNav } from "@/components/services/ServiceNav";
import { JsonLd } from "@/components/shared/JsonLd";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Website design and development, SEO, Google Business Profile management, AI integration and business automation, and licensed stock images and video — from Mercy Joy Digital.",
  path: "/services",
});

export default function ServicesPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: s.title,
        description: s.description,
        url: `${siteConfig.url}/services/${s.slug}`,
        provider: { "@type": "Organization", name: siteConfig.name },
      },
    })),
  };

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        title="Everything your business needs online, under one roof."
        intro="Five services that stand on their own or work together. Each starts with a conversation about your goals and ends with something you can run with confidence."
      />

      <div className="container grid gap-10 py-16 md:py-24 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <ServiceNav items={services.map((s) => ({ id: s.slug, label: s.footerLabel }))} />
        </aside>

        <div className="lg:col-span-9">
          {services.map((s, i) => (
            <section
              key={s.slug}
              id={s.slug}
              aria-labelledby={`${s.slug}-title`}
              className={`scroll-mt-28 ${i > 0 ? "mt-28 border-t border-line pt-20 md:mt-36 md:pt-28" : ""}`}
            >
              <div className="grid gap-10 xl:grid-cols-9">
                <div className="xl:col-span-4">
                  <p className="text-sm text-charcoal/55">{s.kicker}</p>
                  <h2 id={`${s.slug}-title`} className="mt-3 text-display-md text-charcoal">
                    {s.title}
                  </h2>
                  <p className="mt-6 text-lede text-charcoal/70">{s.intro}</p>
                  <div className="mt-8 flex items-end gap-6 border-y border-line py-5">
                    <div>
                      <p className="text-xs text-charcoal/55">Starting price</p>
                      <p className="font-serif text-[1.9rem] leading-tight text-burgundy">{priceLabel(s)}</p>
                    </div>
                    {s.startingPrice && <p className="pb-1 text-sm text-charcoal/55">{s.priceUnit}</p>}
                  </div>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link href={`/contact?service=${s.slug}`} className="btn-primary">
                      Enquire about this
                    </Link>
                    <Link href={`/services/${s.slug}`} className="btn-ghost">
                      Full details
                    </Link>
                  </div>
                </div>
                <div className="xl:col-span-5">
                  <Reveal>
                    <ServiceVisual kind={s.visual} />
                  </Reveal>
                </div>
              </div>

              <div className="mt-14 grid gap-10 md:grid-cols-2">
                <div>
                  <h3 className="font-sans text-sm font-semibold text-charcoal">What you get</h3>
                  <ul className="mt-4 space-y-3">
                    {s.benefits.map((b) => (
                      <li key={b} className="font-serif text-[1.45rem] leading-snug text-charcoal">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-sans text-sm font-semibold text-charcoal">Included</h3>
                  <ul className="mt-4 grid gap-x-6 sm:grid-cols-2">
                    {s.includes.map((x) => (
                      <li key={x} className="border-b border-line py-2.5 text-[0.95rem] text-charcoal/70">
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>

      <CtaBand
        title="Not sure which service you need?"
        text="Tell us what you're trying to achieve and we'll recommend the right combination."
        button="Discuss your project"
      />
    </>
  );
}
