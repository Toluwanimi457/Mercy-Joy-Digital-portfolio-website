import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { displayedTestimonials, siteConfig } from "@/lib/configuration/site";
import { services } from "@/lib/configuration/services";
import { projects } from "@/lib/configuration/portfolio";
import { pageMetadata } from "@/lib/configuration/seo";
import { Reveal } from "@/components/shared/Reveal";
import { Photo } from "@/components/shared/Photo";
import { photos } from "@/lib/configuration/images";
import { ServiceVisual } from "@/components/services/ServiceVisual";
import { ProjectVisual } from "@/components/portfolio/ProjectVisual";
import { ExampleNotice, TestimonialGrid } from "@/components/testimonials/TestimonialGrid";
import { CtaBand } from "@/components/shared/CtaBand";

export const metadata = {
  ...pageMetadata({
    title: "Creative Digital Solutions for Growing Businesses",
    description:
      "Mercy Joy Digital designs websites, improves search visibility, optimizes Google Business Profiles and builds AI-powered business automation for businesses ready to grow.",
    path: "/",
  }),
  title: { absolute: `${siteConfig.name} — Creative Digital Solutions for Businesses Ready to Grow` },
};

const why = [
  "Solutions tailored to business needs.",
  "Professional design and development.",
  "Modern digital technologies.",
  "Strategic thinking.",
  "Clear communication.",
  "Attention to detail.",
  "A commitment to quality.",
];

const process = [
  { n: "01", t: "Discover", d: "Understand the business, objectives and challenges." },
  { n: "02", t: "Strategize", d: "Identify the right solutions and develop a clear approach." },
  { n: "03", t: "Create", d: "Design, develop and implement the agreed solutions." },
  { n: "04", t: "Optimize", d: "Test, refine and improve performance." },
  { n: "05", t: "Grow", d: "Support continued improvement and digital growth." },
];

export default function HomePage() {
  const testimonialData = displayedTestimonials();
  return (
    <>
      {/* ───────────── HERO ───────────── */}
      <section className="grain relative overflow-hidden bg-burgundy text-ivory">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -right-32 top-24 h-[42rem] w-[42rem] rounded-full border border-gold/15" />
          <div className="absolute right-40 top-[28rem] h-64 w-64 rounded-full bg-rose/10 blur-3xl" />
        </div>
        <div className="container relative grid min-h-[100svh] items-center gap-14 pb-20 pt-36 lg:grid-cols-12 lg:pb-28 lg:pt-40">
          <div className="lg:col-span-6">
            <p className="eyebrow text-gold animate-fade-up">{siteConfig.tagline}</p>
            <h1 className="mt-8 text-display-xl text-ivory animate-fade-up [animation-delay:80ms]">
              Creative Digital Solutions for Businesses <em className="font-normal italic text-rose">Ready to Grow.</em>
            </h1>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-ivory/75 animate-fade-up [animation-delay:160ms]">
              From professionally designed websites and search visibility to intelligent business automation, Mercy
              Joy Digital helps businesses build stronger, smarter and more effective digital experiences.
            </p>
            <div className="mt-10 flex flex-wrap gap-4 animate-fade-up [animation-delay:240ms]">
              <Link href="/services" className="btn-gold group">
                Explore Our Services
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/contact" className="btn-outline-light">
                Let&apos;s Work Together
              </Link>
            </div>
            <p className="mt-14 max-w-md border-t border-ivory/15 pt-6 font-serif text-xl italic text-ivory/60 animate-fade-up [animation-delay:320ms]">
              Your Vision. Our Digital Expertise. Better Business Experiences.
            </p>
          </div>

          {/* Asymmetrical editorial photo composition */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[600px] pb-16 pl-10 animate-fade-up [animation-delay:200ms] md:pb-20 md:pl-16">
              <div aria-hidden="true" className="absolute -right-4 -top-4 h-[70%] w-[60%] border border-gold/50" />
              <div className="relative aspect-[4/5] overflow-hidden shadow-mockup">
                <Photo photo={photos.heroDesk} priority sizes="(min-width: 1024px) 40vw, 90vw" />
              </div>
              <div className="absolute bottom-0 left-0 aspect-[4/3] w-[52%] overflow-hidden border-[6px] border-burgundy shadow-mockup">
                <Photo photo={photos.heroWireframes} priority sizes="(min-width: 1024px) 22vw, 50vw" />
              </div>
              <div className="absolute -right-2 bottom-24 hidden rounded-full bg-ivory px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-burgundy shadow-lg md:block">
                Design · Visibility · Automation
              </div>
            </div>
          </div>
        </div>
        <div className="container relative border-t border-ivory/10 py-6">
          <ul className="flex flex-wrap gap-x-10 gap-y-2 text-xs uppercase tracking-[0.22em] text-ivory/55">
            {services.map((s) => (
              <li key={s.slug}>{s.footerLabel}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── BRAND INTRO ───────────── */}
      <section className="py-24 md:py-36">
        <div className="container grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-burgundy">Who we are</p>
            <h2 className="mt-6 text-display-lg text-burgundy">Where Strategy Meets Digital Excellence.</h2>
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-16">
            <Reveal delay={100}>
              <p className="font-serif text-2xl leading-relaxed text-charcoal md:text-[1.75rem]">
                At Mercy Joy Digital, we believe every business deserves a strong digital foundation.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-6 text-lg leading-relaxed text-charcoal/70">
                We combine creativity, technology and strategic thinking to deliver solutions that help businesses
                establish their online presence and move forward with confidence.
              </p>
              <Link href="/about" className="mt-8 inline-flex items-center gap-2 font-semibold text-burgundy">
                <span className="link-underline">More about us</span> <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────── SERVICES PREVIEW (each treatment differs) ───────────── */}
      <section className="bg-ivory-deep py-24 md:py-32" aria-labelledby="services-heading">
        <div className="container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <p className="eyebrow text-burgundy">What we do</p>
              <h2 id="services-heading" className="mt-6 max-w-2xl text-display-md text-burgundy">
                Five services. One connected digital presence.
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <Link href="/services" className="btn-outline">
                View all services <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          {/* 01 — Large split */}
          <ServiceRow index={0} />

          {/* 02 + 03 — offset pair */}
          <div className="mt-24 grid gap-16 lg:grid-cols-2 lg:gap-12">
            {[1, 2].map((i) => {
              const s = services[i];
              return (
                <Reveal key={s.slug} delay={i === 2 ? 120 : 0} className={i === 2 ? "lg:mt-32" : ""}>
                  <article>
                    <div className={i === 1 ? "" : "bg-burgundy p-8 md:p-12"}>
                      <ServiceVisual kind={s.visual} />
                    </div>
                    <ServiceText s={s} />
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* 04 — dark full-width band */}
          <Reveal className="mt-28">
            <article className="grid items-center gap-10 bg-charcoal p-8 text-ivory md:p-14 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <ServiceText s={services[3]} dark />
              </div>
              <div className="lg:col-span-5 lg:col-start-8">
                <ServiceVisual kind={services[3].visual} tone="dark" />
              </div>
            </article>
          </Reveal>

          {/* 05 — reversed split */}
          <ServiceRow index={4} reverse />
        </div>
      </section>

      {/* ───────────── WHY CHOOSE US ───────────── */}
      <section className="py-24 md:py-36">
        <div className="container grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <p className="eyebrow text-burgundy">Why choose us</p>
                <h2 className="mt-6 text-display-lg text-burgundy">
                  Digital Expertise. <em className="font-normal italic text-gold-dark">Thoughtful Execution.</em>
                </h2>
              </Reveal>
            </div>
          </div>
          <ul className="lg:col-span-6 lg:col-start-7">
            {why.map((w, i) => (
              <Reveal as="li" key={w} delay={i * 50} className="flex items-center gap-6 border-b border-burgundy/10 py-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-light text-burgundy">
                  <Check className="h-4 w-4" />
                </span>
                <span className="font-serif text-2xl text-charcoal md:text-[1.7rem]">{w}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── PROCESS ───────────── */}
      <section className="grain bg-burgundy-deep py-24 text-ivory md:py-32" aria-labelledby="process-heading">
        <div className="container">
          <Reveal>
            <p className="eyebrow text-gold">Our process</p>
            <h2 id="process-heading" className="mt-6 max-w-3xl text-display-md text-ivory">
              A clear path from first conversation to continued growth.
            </h2>
          </Reveal>
          <ol className="mt-16 grid gap-px bg-ivory/10 md:grid-cols-5">
            {process.map((p, i) => (
              <Reveal as="li" key={p.n} delay={i * 90} className="group bg-burgundy-deep p-8 transition-colors duration-500 hover:bg-burgundy">
                <span className="font-serif text-6xl text-gold/80">{p.n}</span>
                <h3 className="mt-10 text-3xl text-ivory">{p.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/65">{p.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── PORTFOLIO PREVIEW ───────────── */}
      <section className="py-24 md:py-36" aria-labelledby="work-heading">
        <div className="container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <p className="eyebrow text-burgundy">Selected work</p>
              <h2 id="work-heading" className="mt-6 text-display-md text-burgundy">
                Selected Work. Thoughtfully Executed.
              </h2>
              <p className="mt-4 max-w-xl text-sm text-charcoal/60">
                The projects below are clearly labelled demonstration concepts showing the type of work we deliver.
                Verified client projects will be added with permission.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <Link href="/portfolio" className="btn-outline">
                View portfolio <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-16 grid gap-10 lg:grid-cols-12">
            {projects.slice(0, 3).map((p, i) => (
              <Reveal
                key={p.slug}
                delay={i * 100}
                className={i === 0 ? "lg:col-span-7" : i === 1 ? "lg:col-span-5 lg:mt-28" : "lg:col-span-6 lg:col-start-4"}
              >
                <Link href={`/portfolio/${p.slug}`} className="group block">
                  <div className="relative overflow-hidden">
                    <div className="transition-transform duration-700 group-hover:scale-[1.03]">
                      <ProjectVisual project={p} index={i} />
                    </div>
                    {p.isDemonstration && (
                      <span className="absolute left-4 top-4 rounded-full bg-ivory/95 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-burgundy">
                        Demonstration project
                      </span>
                    )}
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-2xl transition-colors group-hover:text-burgundy md:text-3xl">{p.title}</h3>
                    <span className="text-xs uppercase tracking-[0.18em] text-gold-dark">{p.category}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── TESTIMONIALS PREVIEW ───────────── */}
      <section className="bg-rose-light/50 py-24 md:py-32" aria-labelledby="testimonials-heading">
        <div className="container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <p className="eyebrow text-burgundy">Client experiences</p>
              <h2 id="testimonials-heading" className="mt-6 max-w-3xl text-display-md text-burgundy">
                Words That Reflect Our Work.
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <Link href="/testimonials" className="btn-outline">
                View all <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-14">
            {testimonialData.areExamples && <ExampleNotice className="mb-10" />}
            <TestimonialGrid items={testimonialData.items} areExamples={testimonialData.areExamples} limit={5} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Let's Create Something Exceptional."
        text="Whether you are building a new website, improving your online visibility or exploring smarter business systems, Mercy Joy Digital is ready to help."
        button="Start Your Project"
      />
    </>
  );
}

function ServiceText({ s, dark = false }: { s: (typeof services)[number]; dark?: boolean }) {
  return (
    <div className={dark ? "" : "mt-8"}>
      <p className={`font-sans text-xs font-semibold uppercase tracking-[0.24em] ${dark ? "text-gold" : "text-gold-dark"}`}>
        {s.number} — {s.kicker}
      </p>
      <h3 className={`mt-4 text-4xl md:text-5xl ${dark ? "text-ivory" : "text-burgundy"}`}>{s.title}</h3>
      <p className={`mt-4 max-w-xl leading-relaxed ${dark ? "text-ivory/70" : "text-charcoal/70"}`}>{s.description}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {s.benefits.map((b) => (
          <li
            key={b}
            className={`rounded-full px-3.5 py-1.5 text-xs ${dark ? "bg-white/10 text-ivory/85" : "bg-white text-charcoal/75"}`}
          >
            {b}
          </li>
        ))}
      </ul>
      <Link
        href={`/services/${s.slug}`}
        className={`mt-8 inline-flex items-center gap-2 font-semibold ${dark ? "text-gold" : "text-burgundy"}`}
      >
        <span className="link-underline">Explore {s.shortTitle}</span> <ArrowUpRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

function ServiceRow({ index, reverse = false }: { index: number; reverse?: boolean }) {
  const s = services[index];
  return (
    <article className="mt-24 grid items-center gap-12 lg:grid-cols-12">
      <Reveal className={`lg:col-span-7 ${reverse ? "lg:order-2 lg:col-start-6" : ""}`}>
        <ServiceVisual kind={s.visual} />
      </Reveal>
      <Reveal delay={120} className={`lg:col-span-4 ${reverse ? "lg:order-1 lg:col-start-1" : "lg:col-start-9"}`}>
        <span aria-hidden="true" className="block font-serif text-[7rem] leading-none text-burgundy/10">
          {s.number}
        </span>
        <ServiceText s={s} />
      </Reveal>
    </article>
  );
}
