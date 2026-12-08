import Link from "next/link";
import { displayedTestimonials, siteConfig } from "@/lib/configuration/site";
import { priceLabel, services } from "@/lib/configuration/services";
import { faqs } from "@/lib/configuration/faq";
import { pageMetadata } from "@/lib/configuration/seo";
import { Hero } from "@/components/home/Hero";
import { ServicesIndex } from "@/components/home/ServicesIndex";
import { WorkRail } from "@/components/home/WorkRail";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { FounderNote } from "@/components/home/FounderNote";
import { ScrollText } from "@/components/motion/ScrollText";
import { Magnetic } from "@/components/motion/Magnetic";
import { Accordion } from "@/components/shared/Accordion";
import { ExampleNotice, TestimonialGrid } from "@/components/testimonials/TestimonialGrid";

export const metadata = {
  ...pageMetadata({
    title: "Creative Digital Solutions for Growing Businesses",
    description:
      "Mercy Joy Digital designs websites, improves search visibility, optimizes Google Business Profiles and builds AI-powered business automation for businesses ready to grow.",
    path: "/",
  }),
  title: { absolute: `${siteConfig.name} — Creative Digital Solutions for Businesses Ready to Grow` },
};

const marquee = services.map((s) => s.footerLabel);

export default function HomePage() {
  const t = displayedTestimonials();
  return (
    <>
      <Hero />

      {/* Services marquee */}
      <div className="overflow-hidden border-y border-line bg-ivory py-5" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap font-serif text-3xl text-charcoal/70 hover:[animation-play-state:paused] md:text-4xl">
          {[...marquee, ...marquee, ...marquee, ...marquee].map((m, i) => (
            <span key={i} className="flex items-center gap-12">
              {m}
              <span className="h-2 w-2 rounded-full bg-gold" />
            </span>
          ))}
        </div>
      </div>

      {/* Who it's for */}
      <section className="bg-white py-28 md:py-40">
        <div className="container grid gap-10 lg:grid-cols-12">
          <p className="kicker lg:col-span-3 lg:pt-4">Who we work with</p>
          <ScrollText
            className="font-serif text-[2rem] leading-[1.25] text-charcoal md:text-[2.9rem] lg:col-span-9"
            text="Startups, growing businesses and established companies that need a website people trust, a presence people can find, and systems that stop enquiries slipping through the cracks. We do that work carefully, explain it clearly, and build it so you can run it yourself."
          />
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-white pb-28 md:pb-40" aria-labelledby="services-heading">
        <div className="container">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 id="services-heading" className="max-w-2xl text-display-lg text-charcoal">
              Five services that work better together.
            </h2>
            <Link href="/services" className="link-line self-start pb-1 font-medium text-burgundy md:self-auto">
              Compare all services
            </Link>
          </div>
          <ServicesIndex />
        </div>
      </section>

      {/* Work */}
      <section className="bg-ivory py-28 md:py-36" aria-labelledby="work-heading">
        <div className="container mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 id="work-heading" className="text-display-lg text-charcoal">
              Selected work
            </h2>
            <p className="mt-4 max-w-lg text-charcoal/65">
              Live websites from our portfolio. Drag or scroll to browse, and open any project to visit the site.
            </p>
          </div>
          <Link href="/portfolio" className="link-line self-start pb-1 font-medium text-burgundy md:self-auto">
            View the portfolio
          </Link>
        </div>
        <WorkRail />
      </section>

      {/* Why choose us */}
      <section className="bg-white py-28 md:py-40" aria-labelledby="why-heading">
        <div className="container grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <h2 id="why-heading" className="text-display-lg text-charcoal">
                Why businesses choose Mercy Joy Digital
              </h2>
              <p className="mt-6 max-w-md text-lede text-charcoal/65">
                One partner for your website, your visibility and the systems behind them, so nothing falls between
                providers.
              </p>
            </div>
          </div>
          <dl className="border-t border-charcoal/15 lg:col-span-7">
            {[
              ["Built around your business", "Solutions shaped by your goals and customers, not a one-size-fits-all package."],
              ["Design and development under one roof", "Strategy, design, build and launch handled together, so the result is consistent."],
              ["The right platform for the job", "WordPress, Shopify, Wix, Squarespace or custom code, chosen for how you work."],
              ["Clear, regular communication", "Plain-language updates at every stage and a written proposal before work starts."],
              ["Attention to detail", "Speed, accessibility, mobile layouts and the small things visitors notice."],
              ["Support after launch", "Maintenance, reporting and improvements as your business grows."],
            ].map(([t, d]) => (
              <div key={t} className="group grid gap-2 border-b border-charcoal/15 py-7 md:grid-cols-[1fr_1.15fr] md:gap-10">
                <dt className="font-serif text-[1.75rem] leading-tight text-charcoal transition-colors duration-300 group-hover:text-burgundy">{t}</dt>
                <dd className="text-charcoal/65 md:pt-1.5">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Process */}
      <section className="bg-burgundy py-28 text-white md:py-40" aria-labelledby="process-heading">
        <div className="container grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <h2 id="process-heading" className="text-display-lg text-white">
                How a project runs
              </h2>
              <p className="mt-6 max-w-md text-lede text-white/70">
                Five clear stages, so you always know what&apos;s happening, what&apos;s next and what we need from you.
              </p>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ProcessSteps />
          </div>
        </div>
      </section>

      {/* Ways to work together */}
      <section className="bg-white py-28 md:py-40" aria-labelledby="pricing-heading">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-12">
            <h2 id="pricing-heading" className="text-display-lg text-charcoal lg:col-span-6">
              Ways to work together
            </h2>
            <p className="text-lede text-charcoal/65 lg:col-span-5 lg:col-start-8 lg:pt-4">
              Choose one service or combine several. Every project is confirmed in a written proposal after a short
              conversation about your goals, so you know the scope and cost before anything starts.
            </p>
          </div>
          <div className="mt-16 overflow-hidden border-t border-charcoal/15">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/contact?service=${s.slug}`}
                className="group grid gap-3 border-b border-charcoal/15 py-7 transition-colors duration-300 hover:bg-ivory md:grid-cols-12 md:items-center md:px-4"
              >
                <span className="font-serif text-[1.7rem] leading-tight text-charcoal md:col-span-4">{s.footerLabel}</span>
                <span className="text-[0.95rem] text-charcoal/65 md:col-span-4">{s.benefits.join(" ")}</span>
                <span className="md:col-span-2">
                  <span className="block font-serif text-2xl text-burgundy">{priceLabel(s)}</span>
                  {s.startingPrice && <span className="text-xs text-charcoal/55">{s.priceUnit}</span>}
                </span>
                <span className="text-sm font-semibold text-burgundy md:col-span-2 md:text-right">
                  <span className="link-line pb-0.5">Get a quote</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="bg-ivory py-28 md:py-40">
        <div className="container">
          <FounderNote />
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-28 md:py-36" aria-labelledby="testimonials-heading">
        <div className="container">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 id="testimonials-heading" className="max-w-3xl text-display-lg text-charcoal">
              Words that reflect our work
            </h2>
            <Link href="/testimonials" className="link-line self-start pb-1 font-medium text-burgundy md:self-auto">
              Read all
            </Link>
          </div>
          {t.areExamples && <ExampleNotice className="mb-10" />}
          <TestimonialGrid items={t.items} areExamples={t.areExamples} limit={5} />
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ivory py-28 md:py-36" aria-labelledby="faq-heading">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="faq-heading" className="text-display-md text-charcoal">
              Questions people ask before starting
            </h2>
            <Link href="/faq" className="link-line mt-6 inline-block pb-1 font-medium text-burgundy">
              See all questions
            </Link>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={[faqs[0], faqs[5], faqs[2], faqs[9], faqs[13]]} />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-burgundy py-28 text-white md:py-40">
        <div className="container text-center">
          <h2 className="mx-auto max-w-5xl text-display-xl text-white">Tell us what you&apos;re building.</h2>
          <p className="mx-auto mt-8 max-w-xl text-lede text-white/70">
            A new website, better visibility or smarter systems. Send a short message and we&apos;ll reply by email
            to talk it through.
          </p>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Magnetic strength={0.4}>
              <Link href="/contact" className="btn-light !px-10 !py-5 !text-base">
                Start a project
              </Link>
            </Magnetic>
            <Link href="/services" className="btn-ghost-light !px-10 !py-5 !text-base">
              Explore services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
