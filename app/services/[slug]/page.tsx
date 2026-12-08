import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { getService, services } from "@/lib/configuration/services";
import { siteConfig } from "@/lib/configuration/site";
import { pageMetadata } from "@/lib/configuration/seo";
import { Reveal } from "@/components/shared/Reveal";
import { CtaBand } from "@/components/shared/CtaBand";
import { ServiceVisual } from "@/components/services/ServiceVisual";
import { JsonLd } from "@/components/shared/JsonLd";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({ title: s.title, description: s.description, path: `/services/${s.slug}` });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const idx = services.findIndex((x) => x.slug === s.slug);
  const next = services[(idx + 1) % services.length];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          description: s.description,
          serviceType: s.title,
          url: `${siteConfig.url}/services/${s.slug}`,
          provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
            { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.url}/services` },
            { "@type": "ListItem", position: 3, name: s.title, item: `${siteConfig.url}/services/${s.slug}` },
          ],
        }}
      />

      <section className="grain relative overflow-hidden bg-burgundy pb-20 pt-36 text-ivory md:pb-28 md:pt-44">
        <div className="container grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Link href="/services" className="inline-flex items-center gap-2 text-sm text-ivory/70 hover:text-ivory">
              <ArrowLeft className="h-4 w-4" /> All services
            </Link>
            <p className="eyebrow mt-10 text-gold">
              Service {s.number} · {s.kicker}
            </p>
            <h1 className="mt-6 text-display-lg text-ivory">{s.title}</h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ivory/75">{s.description}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href={`/contact?service=${s.slug}`} className="btn-gold">
                Enquire about this service <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className={s.visual === "flow" ? "" : s.visual === "search" ? "" : "rounded-sm bg-ivory/95 p-6 md:p-8"}>
              <ServiceVisual kind={s.visual} tone={s.visual === "flow" ? "dark" : "light"} />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="font-serif text-3xl leading-snug text-burgundy md:text-4xl">{s.intro}</p>
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50">Benefits</h2>
            </Reveal>
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {s.benefits.map((b, i) => (
                <Reveal as="li" key={b} delay={i * 80} className="bg-white p-6 shadow-sm">
                  <Check className="h-5 w-5 text-gold-dark" />
                  <p className="mt-4 font-serif text-xl leading-snug text-charcoal">{b}</p>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={100}>
              <h2 className="mt-14 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50">
                What&apos;s included
              </h2>
              <ul className="mt-5 grid sm:grid-cols-2 sm:gap-x-8">
                {s.includes.map((x) => (
                  <li key={x} className="flex items-center gap-3 border-b border-burgundy/10 py-3.5 text-charcoal/80">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" /> {x}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-ivory-deep py-24 md:py-32">
        <div className="container">
          <Reveal>
            <p className="eyebrow text-burgundy">How we approach it</p>
          </Reveal>
          <div className="mt-12 grid gap-12 md:grid-cols-3">
            {s.details.map((d, i) => (
              <Reveal key={d.heading} delay={i * 100} className="border-t-2 border-burgundy pt-8">
                <span className="text-xs font-semibold tracking-[0.2em] text-gold-dark">0{i + 1}</span>
                <h3 className="mt-4 text-3xl text-burgundy">{d.heading}</h3>
                <p className="mt-4 leading-relaxed text-charcoal/70">{d.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-burgundy/10 py-14">
        <div className="container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="text-sm uppercase tracking-[0.2em] text-charcoal/50">Next service</p>
          <Link href={`/services/${next.slug}`} className="group inline-flex items-center gap-4 font-serif text-3xl text-burgundy md:text-4xl">
            {next.number} — {next.title}
            <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <CtaBand
        title="Not Sure Which Service Your Business Needs?"
        text="Let's discuss your objectives and identify the right digital solutions for your business."
        button="Discuss Your Project"
        href={`/contact?service=${s.slug}`}
      />
    </>
  );
}
