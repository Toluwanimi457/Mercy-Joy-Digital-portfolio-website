import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getService, priceLabel, services } from "@/lib/configuration/services";
import { siteConfig } from "@/lib/configuration/site";
import { faqs } from "@/lib/configuration/faq";
import { pageMetadata } from "@/lib/configuration/seo";
import { CtaBand } from "@/components/shared/CtaBand";
import { ServiceVisual } from "@/components/services/ServiceVisual";
import { JsonLd } from "@/components/shared/JsonLd";
import { Accordion } from "@/components/shared/Accordion";
import { Photo } from "@/components/shared/Photo";
import { Parallax } from "@/components/motion/Parallax";
import { Magnetic } from "@/components/motion/Magnetic";
import { additionalTechnologies, platforms, serviceContent } from "@/lib/configuration/service-content";
import { licensingInfo } from "@/lib/configuration/stock-catalogue";
import { SectionGrid } from "@/components/services/SectionGrid";
import { PlatformBlocks } from "@/components/services/PlatformBlocks";
import { CrmCmsFlow } from "@/components/services/CrmCmsFlow";
import { StockCatalogue } from "@/components/services/StockCatalogue";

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

/** FAQ entries relevant to each service (indexes into lib/configuration/faq.ts). */
const relatedFaqs: Record<string, number[]> = {
  "website-design-development": [1, 2, 3, 5, 6],
  "search-engine-optimization": [4, 12, 13],
  "google-business-profile": [7, 12, 13],
  "ai-integration-automation": [8, 9, 12],
  "stock-images-video": [10, 11, 12],
};

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const c = serviceContent[s.slug];
  const others = services.filter((x) => x.slug !== s.slug);
  const qs = [...c.faqs, ...(relatedFaqs[s.slug] || []).map((i) => faqs[i]).filter(Boolean)];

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

      {/* Header */}
      <section className="bg-white pt-[120px] md:pt-[150px]">
        <div className="container">
          <nav aria-label="Breadcrumb" className="text-sm text-charcoal/55">
            <Link href="/services" className="link-line pb-0.5 hover:text-burgundy">
              Services
            </Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-charcoal">{s.footerLabel}</span>
          </nav>
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <h1 className="text-display-xl text-charcoal lg:col-span-8">
              <span className="line-mask">
                <span style={{ ["--d" as string]: "100ms" }}>{s.title}</span>
              </span>
            </h1>
            <div className="animate-fade-up [animation-delay:350ms] lg:col-span-4 lg:pb-3">
              <p className="text-lede text-charcoal/65">{s.description}</p>
              <div className="mt-6 flex items-center gap-5">
                <Magnetic>
                  <Link href={`/contact?service=${s.slug}`} className="btn-primary">
                    Enquire about this
                  </Link>
                </Magnetic>
                <span className="text-sm text-charcoal/60">
                  {priceLabel(s)}
                  {s.startingPrice ? `, ${s.priceUnit}` : ""}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="container mt-14 md:mt-20">
          <div className="relative aspect-[16/9] overflow-hidden md:aspect-[21/9]">
            <Parallax speed={0.1}>
              <Photo photo={s.photo} priority sizes="100vw" />
            </Parallax>
          </div>
        </div>
      </section>

      {/* Intro + benefits */}
      <section className="bg-white py-24 md:py-36">
        <div className="container grid gap-14 lg:grid-cols-12">
          <p className="font-serif text-[1.9rem] leading-[1.3] text-charcoal md:text-[2.5rem] lg:col-span-7">{s.intro}</p>
          <ul className="space-y-5 border-l border-gold pl-8 lg:col-span-4 lg:col-start-9">
            {s.benefits.map((b) => (
              <li key={b} className="font-serif text-[1.5rem] leading-snug text-burgundy">
                {b}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Service-specific detail */}
      <section className="bg-white pb-24 md:pb-32">
        <div className="container">
          <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="text-display-md text-charcoal lg:col-span-6">{c.sectionsHeading}</h2>
            <p className="text-lede text-charcoal/65 lg:col-span-5 lg:col-start-8">{c.sectionsIntro}</p>
          </div>
          <SectionGrid sections={c.sections} />
        </div>
      </section>

      {s.slug === "website-design-development" && (
        <>
          <section className="border-t border-line bg-white py-20 md:py-28">
            <div className="container grid gap-8 lg:grid-cols-12 lg:items-end">
              <h2 className="text-display-lg text-charcoal lg:col-span-6">Platforms and tools we work with</h2>
              <div className="lg:col-span-6">
                <p className="text-lede text-charcoal/65">
                  Website builders, an ecommerce platform, design tools and hosting each do a different job. Here&apos;s
                  how we use each one.
                </p>
                <nav aria-label="Jump to a platform" className="mt-6 flex flex-wrap gap-2">
                  {platforms.map((p) => (
                    <a
                      key={p.name}
                      href={`#platform-${p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                      className="rounded-full border border-charcoal/15 px-4 py-2 text-sm text-charcoal/75 transition-colors hover:border-burgundy hover:text-burgundy"
                    >
                      {p.name}
                    </a>
                  ))}
                  <a href="#platform-more" className="rounded-full border border-charcoal/15 px-4 py-2 text-sm text-charcoal/75 transition-colors hover:border-burgundy hover:text-burgundy">
                    More technologies
                  </a>
                </nav>
              </div>
            </div>
          </section>
          <PlatformBlocks platforms={platforms} />
          <section id="platform-more" className="scroll-mt-24 bg-white py-20 md:py-28">
            <div className="container grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-sm font-medium text-burgundy">Additional technologies</p>
                <h3 className="mt-3 font-serif text-[clamp(2.4rem,4vw,3.6rem)] leading-none text-charcoal">And whatever else the project needs</h3>
                <p className="mt-6 text-lede text-charcoal/65">{additionalTechnologies.body}</p>
                <Link href="/contact?service=website-design-development" className="btn-primary mt-8">
                  Ask about your platform
                </Link>
              </div>
              <ul className="self-end lg:col-span-6 lg:col-start-7">
                {additionalTechnologies.items.map((x) => (
                  <li key={x} className="border-b border-line py-3.5 text-charcoal/80 first:border-t">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}

      {s.slug === "ai-integration-automation" && (
        <section className="bg-burgundy py-24 text-white md:py-32">
          <div className="container">
            <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
              <h2 className="text-display-lg text-white lg:col-span-6">CRM + CMS integration</h2>
              <p className="text-lede text-white/70 lg:col-span-5 lg:col-start-8">
                Your CRM holds your customers; your CMS holds your website content. Connected, they share information
                automatically. Choose an example to see the flow.
              </p>
            </div>
            <CrmCmsFlow />
          </div>
        </section>
      )}

      {s.slug === "stock-images-video" && (
        <>
          <section id="catalogue" className="scroll-mt-24 bg-ivory py-24 md:py-32">
            <div className="container">
              <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
                <h2 className="text-display-lg text-charcoal lg:col-span-6">Visual asset catalogue</h2>
                <p className="text-lede text-charcoal/65 lg:col-span-5 lg:col-start-8">
                  Search by keyword, filter by industry and type, and request what you need. Licence terms are
                  confirmed in writing before anything is supplied.
                </p>
              </div>
              <StockCatalogue />
            </div>
          </section>
          <section className="bg-white py-24 md:py-32">
            <div className="container grid gap-12 lg:grid-cols-12">
              <h2 className="text-display-md text-charcoal lg:col-span-4">Licensing, explained plainly</h2>
              <ul className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:col-span-8">
                {licensingInfo.map((l) => (
                  <li key={l.t} className="bg-white p-8">
                    <h3 className="font-serif text-[1.6rem] text-charcoal">{l.t}</h3>
                    <p className="mt-2 text-charcoal/65">{l.d}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}

      {/* Approach */}
      <section className="bg-white py-24 md:py-32">
        <div className="container grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="max-w-2xl text-display-md text-charcoal">How we approach it</h2>
            <div className="mt-10 space-y-8">
              {s.details.map((d) => (
                <div key={d.heading} className="border-l border-gold pl-6">
                  <h3 className="font-serif text-[1.65rem] leading-tight text-charcoal">{d.heading}</h3>
                  <p className="mt-2 text-charcoal/65">{d.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <ServiceVisual kind={s.visual} />
          </div>
        </div>
      </section>

      {/* Tools */}
      {c.tools && (
        <section className="border-t border-line bg-white py-20">
          <div className="container grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-[2.2rem] leading-tight text-charcoal">{c.tools.heading}</h2>
              <p className="mt-2 text-charcoal/65">{c.tools.intro}</p>
            </div>
            <ul className="flex flex-wrap gap-3 lg:col-span-8">
              {c.tools.items.map((t) => (
                <li key={t} className="rounded-full border border-charcoal/15 px-5 py-3 font-medium text-charcoal">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Process */}
      <section className="bg-charcoal py-24 text-white md:py-32">
        <div className="container">
          <h2 className="text-display-md text-white">{c.processHeading}</h2>
          <ol className={`mt-14 grid gap-10 sm:grid-cols-2 ${c.process.length === 6 ? "lg:grid-cols-6" : c.process.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-5"}`}>
            {c.process.map((p, i) => (
              <li key={p.t} className="border-t border-white/20 pt-6">
                <span className="text-sm text-gold">Step {i + 1}</span>
                <h3 className="mt-3 font-serif text-[1.6rem] leading-tight text-white">{p.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{p.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      {qs.length > 0 && (
        <section className="bg-white py-24 md:py-36">
          <div className="container grid gap-12 lg:grid-cols-12">
            <h2 className="text-display-md text-charcoal lg:col-span-4">Common questions</h2>
            <div className="lg:col-span-8">
              <Accordion items={qs} />
            </div>
          </div>
        </section>
      )}

      {/* Other services */}
      <section className="border-t border-line bg-white py-20">
        <div className="container">
          <h2 className="text-sm font-medium text-charcoal/60">Other services</h2>
          <ul className="mt-6 grid gap-x-10 md:grid-cols-2">
            {others.map((o) => (
              <li key={o.slug} className="border-b border-line">
                <Link href={`/services/${o.slug}`} className="group flex items-center justify-between py-5">
                  <span className="font-serif text-[1.7rem] text-charcoal transition-colors group-hover:text-burgundy">{o.footerLabel}</span>
                  <span className="text-sm text-charcoal/50 transition-transform duration-500 ease-expo group-hover:translate-x-1">View</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title={`Ready to talk about ${s.footerLabel}?`}
        text="Send a short message about your business and goals. We'll reply by email."
        button="Enquire about this"
        href={`/contact?service=${s.slug}`}
      />
    </>
  );
}
