import Link from "next/link";
import { displayedTestimonials, siteConfig } from "@/lib/configuration/site";
import { services } from "@/lib/configuration/services";
import { faqs } from "@/lib/configuration/faq";
import { pageMetadata } from "@/lib/configuration/seo";
import { Hero } from "@/components/home/Hero";
import { PromoBanner } from "@/components/home/PromoBanner";
import { ServiceCards } from "@/components/home/ServiceCards";
import { Pricing } from "@/components/home/Pricing";
import { WorkRail } from "@/components/home/WorkRail";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { FounderNote } from "@/components/home/FounderNote";
import { AreasServed } from "@/components/home/AreasServed";
import { ScrollText } from "@/components/motion/ScrollText";
import { Magnetic } from "@/components/motion/Magnetic";
import { Accordion } from "@/components/shared/Accordion";
import { TestimonialGrid } from "@/components/testimonials/TestimonialGrid";
import { ReviewInvite } from "@/components/testimonials/ReviewInvite";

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

const whyUs: [string, string][] = [
  ["One partner for everything digital", "Website, search, Google profile, automation and visuals under one roof, so nothing falls between providers."],
  ["The right tools for the job", "WordPress, Shopify, Wix, Squarespace or custom code, chosen for how your business works."],
  ["Honest, clear communication", "Plain-language updates, a written proposal before work starts, and no promises we can't keep."],
  ["Built to grow with you", "Sites and systems you can run yourself, with support and improvements after launch."],
];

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

      <PromoBanner />

      {/* Founder intro */}
      <section className="bg-base py-28 md:py-36">
        <div className="container">
          <FounderNote />
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-base pb-28 md:pb-36" aria-labelledby="services-heading">
        <div className="container">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 id="services-heading" className="max-w-2xl text-display-lg text-charcoal">
                Five services that work better together
              </h2>
              <p className="mt-4 max-w-xl text-charcoal/65">Pick one, or combine them for a complete digital presence.</p>
            </div>
            <Link href="/services" className="link-line self-start pb-1 font-medium text-burgundy md:self-auto">
              All services
            </Link>
          </div>
          <ServiceCards />
        </div>
      </section>

      <Pricing />

      {/* Why choose us */}
      <section className="bg-ivory py-28 md:py-36" aria-labelledby="why-heading">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <h2 id="why-heading" className="text-display-lg text-charcoal lg:col-span-6">
              Why Mercy Joy Digital
            </h2>
            <ScrollText
              className="text-lede text-charcoal lg:col-span-5 lg:col-start-8"
              text="We help businesses establish, improve and grow their online presence with care, clarity and craft."
            />
          </div>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map(([title, body]) => (
              <li key={title} className="group rounded-xl border border-line bg-base p-8 transition-all duration-500 ease-expo hover:-translate-y-1 hover:border-burgundy/50">
                <span className="block h-1 w-10 rounded-full bg-gradient-to-r from-burgundy to-rose transition-all duration-500 group-hover:w-16" aria-hidden="true" />
                <h3 className="mt-6 font-serif text-[1.45rem] leading-tight text-charcoal">{title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-charcoal/65">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured websites */}
      <section className="bg-base py-28 md:py-36" aria-labelledby="work-heading">
        <div className="container mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 id="work-heading" className="text-display-lg text-charcoal">
              Featured websites
            </h2>
            <p className="mt-4 max-w-lg text-charcoal/65">Live websites from our portfolio. Drag or scroll to browse, and open any project to visit the site.</p>
          </div>
          <Link href="/portfolio" className="link-line self-start pb-1 font-medium text-burgundy md:self-auto">
            View the portfolio
          </Link>
        </div>
        <WorkRail />
      </section>

      {/* Client feedback */}
      <section className="bg-ivory py-28 md:py-36" aria-labelledby="testimonials-heading">
        <div className="container">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 id="testimonials-heading" className="max-w-3xl text-display-lg text-charcoal">
              Client feedback
            </h2>
            <div className="flex flex-wrap gap-3">
              <Link href={siteConfig.reviews.allReviewsHref} className="btn-ghost !py-3">
                Read all feedback
              </Link>
              {siteConfig.reviews.googleReviewsUrl && (
                <a href={siteConfig.reviews.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-3">
                  Google reviews
                </a>
              )}
            </div>
          </div>
          {t.items.length > 0 ? <TestimonialGrid items={t.items} areExamples={false} limit={5} /> : <ReviewInvite />}
        </div>
      </section>

      {/* Process */}
      <section className="bg-band py-28 text-white md:py-40" aria-labelledby="process-heading">
        <div className="container grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <h2 id="process-heading" className="text-display-lg text-white">
                Our working process
              </h2>
              <p className="mt-6 max-w-md text-lede text-white/70">
                Clear stages, so you always know what&apos;s happening, what&apos;s next and what we need from you.
              </p>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ProcessSteps />
          </div>
        </div>
      </section>

      <AreasServed />

      {/* FAQ */}
      <section className="bg-base py-28 md:py-36" aria-labelledby="faq-heading">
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
      <section className="bg-band py-28 text-white md:py-40">
        <div className="container text-center">
          <h2 className="mx-auto max-w-5xl text-display-xl text-white">Tell us what you&apos;re building.</h2>
          <p className="mx-auto mt-8 max-w-xl text-lede text-white/70">
            A new website, better visibility or smarter systems. Send a short message and we&apos;ll reply by email to
            talk it through.
          </p>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Magnetic strength={0.4}>
              <Link href="/contact" className="btn-light !px-10 !py-5 !text-base">
                Start a project
              </Link>
            </Magnetic>
            <Link href="/services" className="btn-ghost-light !px-10 !py-5 !text-base">
              Explore our services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
