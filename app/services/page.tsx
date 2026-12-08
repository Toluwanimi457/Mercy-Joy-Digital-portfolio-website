import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { services } from "@/lib/configuration/services";
import { siteConfig } from "@/lib/configuration/site";
import { pageMetadata } from "@/lib/configuration/seo";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { CtaBand } from "@/components/shared/CtaBand";
import { ServiceVisual } from "@/components/services/ServiceVisual";
import { JsonLd } from "@/components/shared/JsonLd";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Website design and development, SEO, Google Business Profile management, AI integration and business automation, and licensed stock images and video — from Mercy Joy Digital.",
  path: "/services",
});

const bands = ["bg-ivory", "bg-white", "bg-rose-light/40", "bg-ivory-deep", "bg-ivory"];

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
        eyebrow="Our services"
        title={
          <>
            Digital solutions, <em className="font-normal italic text-rose">thoughtfully</em> delivered.
          </>
        }
        intro="Five specialist services that can stand alone or work together to give your business a stronger, more connected online presence."
      >
        <div className="container relative mt-16">
          <nav aria-label="Services on this page" className="flex flex-wrap gap-3">
            {services.map((s) => (
              <a key={s.slug} href={`#${s.slug}`} className="btn-outline-light !px-5 !py-2.5 !text-xs">
                {s.number} · {s.footerLabel}
              </a>
            ))}
          </nav>
        </div>
      </PageHero>

      {services.map((s, i) => {
        const reverse = i % 2 === 1;
        return (
          <section key={s.slug} id={s.slug} className={`scroll-mt-24 py-24 md:py-32 ${bands[i]}`} aria-labelledby={`${s.slug}-title`}>
            <div className="container grid items-start gap-14 lg:grid-cols-12">
              <div className={`lg:col-span-5 ${reverse ? "lg:order-2 lg:col-start-8" : ""}`}>
                <Reveal>
                  <span aria-hidden="true" className="block font-serif text-[6rem] leading-none text-burgundy/10 md:text-[8rem]">
                    {s.number}
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark">{s.kicker}</p>
                  <h2 id={`${s.slug}-title`} className="mt-4 text-display-md text-burgundy">
                    {s.title}
                  </h2>
                  <p className="mt-6 text-lg leading-relaxed text-charcoal/75">{s.description}</p>
                </Reveal>

                <Reveal delay={100}>
                  <h3 className="mt-10 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50">Benefits</h3>
                  <ul className="mt-4 space-y-3">
                    {s.benefits.map((b) => (
                      <li key={b} className="flex items-center gap-3 font-serif text-xl text-charcoal">
                        <Check className="h-4 w-4 shrink-0 text-gold-dark" /> {b}
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal delay={160} className="mt-10 flex flex-wrap gap-3">
                  <Link href={`/contact?service=${s.slug}`} className="btn-primary">
                    Enquire about {s.shortTitle} <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link href={`/services/${s.slug}`} className="btn-outline">
                    Learn more
                  </Link>
                </Reveal>
              </div>

              <div className={`lg:col-span-6 ${reverse ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}`}>
                <Reveal mask>
                  <div className={i === 2 ? "bg-burgundy/95 px-6 py-12" : i === 4 ? "bg-white p-6 shadow-sm" : ""}>
                    <ServiceVisual kind={s.visual} />
                  </div>
                </Reveal>
                <Reveal delay={120}>
                  <h3 className="mt-12 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50">
                    What&apos;s included
                  </h3>
                  <ul className="mt-5 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                    {s.includes.map((x) => (
                      <li key={x} className="border-b border-burgundy/10 py-3 text-charcoal/80">
                        {x}
                      </li>
                    ))}
                  </ul>
                  {s.slug === "stock-images-video" && (
                    <p className="mt-6 border-l-2 border-gold pl-4 text-sm leading-relaxed text-charcoal/70">
                      <strong className="text-charcoal">Licensing &amp; usage:</strong> every asset is supplied with its
                      licence terms — whether it is cleared for commercial use, where it may be used, whether attribution
                      is required and any restrictions. Editorial-only assets are clearly flagged.{" "}
                      <Link href={`/services/${s.slug}`} className="text-burgundy underline underline-offset-4">
                        Read more about licensing
                      </Link>
                      .
                    </p>
                  )}
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}

      <CtaBand
        title="Not Sure Which Service Your Business Needs?"
        text="Let's discuss your objectives and identify the right digital solutions for your business."
        button="Discuss Your Project"
      />
    </>
  );
}
