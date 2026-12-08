import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/configuration/site";
import { pageMetadata } from "@/lib/configuration/seo";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { CtaBand } from "@/components/shared/CtaBand";
import { Photo } from "@/components/shared/Photo";
import { photos } from "@/lib/configuration/images";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Meet Mercy Joy Digital, founded by Mercy Joy — a digital solutions business combining strategy, technology and creativity to help businesses build, improve and manage their online presence.",
  path: "/about",
});

const values = [
  { t: "Excellence", d: "Work held to a high standard, in what you see and in what you don't." },
  { t: "Integrity", d: "Honest advice, realistic expectations and no inflated promises." },
  { t: "Innovation", d: "Modern tools and techniques, adopted where they genuinely help." },
  { t: "Creativity", d: "Considered design that gives every business its own character." },
  { t: "Clarity", d: "Plain-language communication at every stage of a project." },
  { t: "Continuous improvement", d: "Testing, learning and refining — for our clients and ourselves." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Mercy Joy Digital"
        title={
          <>
            Thoughtful Digital Solutions. <em className="font-normal italic text-rose">Built Around Your Vision.</em>
          </>
        }
        intro="A digital solutions business helping organisations establish, improve and grow their online presence — with care, clarity and craft."
      />

      {/* Founder introduction */}
      <section className="py-24 md:py-36" aria-labelledby="founder-heading">
        <div className="container grid items-center gap-16 lg:grid-cols-12">
          <Reveal mask className="relative lg:col-span-5">
            {/* Founder portrait placeholder — replace with an approved photo (e.g. /images/founder.jpg via next/image). */}
            <div className="relative aspect-[4/5] overflow-hidden bg-[linear-gradient(160deg,#542B45_0%,#6B3A59_55%,#D3B47D_140%)]">
              <div className="absolute inset-0 flex flex-col items-center justify-center text-ivory">
                <span className="font-serif text-[9rem] leading-none text-gold/80">MJ</span>
                <span className="mt-4 rounded-full border border-ivory/30 px-4 py-1.5 text-[0.65rem] uppercase tracking-[0.22em] text-ivory/70">
                  Founder photo placeholder
                </span>
              </div>
            </div>
            <div aria-hidden="true" className="absolute -bottom-6 -right-6 -z-10 h-full w-full border border-gold/60" />
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p className="eyebrow text-burgundy">Meet the founder</p>
              <h2 id="founder-heading" className="mt-6 text-display-md text-burgundy">
                {siteConfig.founder}
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-8 font-serif text-2xl leading-relaxed text-charcoal md:text-[1.7rem]">
                Founded by Mercy Joy, Mercy Joy Digital brings together digital marketing knowledge, online business
                expertise and practical technology solutions to help businesses build, improve and manage their online
                presence.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="bg-ivory-deep py-24 md:py-32" aria-labelledby="story-heading">
        <div className="container grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-burgundy">Our story</p>
            <h2 id="story-heading" className="mt-6 text-display-md text-burgundy">
              Why Mercy Joy Digital exists.
            </h2>
            <div className="relative mt-10 aspect-[4/3] overflow-hidden shadow-mockup">
              <Photo photo={photos.aboutStory} sizes="(min-width: 1024px) 30vw, 100vw" />
            </div>
          </Reveal>
          <Reveal delay={100} className="space-y-6 text-lg leading-relaxed text-charcoal/75 lg:col-span-7 lg:col-start-6">
            <p>
              Many businesses know they need a stronger online presence but find the digital landscape fragmented: a
              website from one provider, search visibility from another, scattered business listings, and tools that
              don&apos;t talk to each other.
            </p>
            <p>
              Mercy Joy Digital was created to bring those pieces together. The vision is simple — to give businesses
              of every size a single, thoughtful partner who can design their website, help people find it, keep their
              business information accurate, connect their systems and supply visuals that represent them well.
            </p>
            <p>
              Every engagement starts with understanding the business behind the brief, so that the solutions we
              deliver are practical, appropriate and built to last.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission / Vision — editorial split */}
      <section className="grid md:grid-cols-2">
        <div className="grain bg-burgundy px-6 py-20 text-ivory md:px-14 md:py-28 lg:px-20">
          <Reveal>
            <p className="eyebrow text-gold">Our mission</p>
            <p className="mt-8 font-serif text-3xl leading-snug md:text-4xl">
              To help businesses make better use of digital technology through professional, practical and
              thoughtfully executed digital solutions.
            </p>
          </Reveal>
        </div>
        <div className="bg-rose-light px-6 py-20 md:px-14 md:py-28 lg:px-20">
          <Reveal delay={120}>
            <p className="eyebrow text-burgundy">Our vision</p>
            <p className="mt-8 font-serif text-3xl leading-snug text-burgundy md:text-4xl">
              To become a trusted digital solutions partner helping businesses create stronger and more sustainable
              digital experiences.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 md:py-36" aria-labelledby="values-heading">
        <div className="container">
          <Reveal>
            <p className="eyebrow text-burgundy">Our core values</p>
            <h2 id="values-heading" className="mt-6 max-w-2xl text-display-md text-burgundy">
              The principles behind every project.
            </h2>
          </Reveal>
          <ul className="mt-16 grid gap-x-12 md:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal as="li" key={v.t} delay={(i % 3) * 80} className="border-t border-burgundy/15 py-10">
                <span className="text-xs font-semibold tracking-[0.2em] text-gold-dark">0{i + 1}</span>
                <h3 className="mt-4 text-3xl text-burgundy">{v.t}</h3>
                <p className="mt-3 leading-relaxed text-charcoal/65">{v.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-charcoal py-24 text-ivory md:py-32" aria-labelledby="approach-heading">
        <div className="container grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-gold">Our approach</p>
            <h2 id="approach-heading" className="mt-6 text-display-md text-ivory">
              Strategy, technology and creativity — in that order.
            </h2>
            <div className="relative mt-10 aspect-[5/4] overflow-hidden">
              <Photo photo={photos.aboutApproach} sizes="(min-width: 1024px) 38vw, 100vw" />
            </div>
          </Reveal>
          <div className="space-y-10 lg:col-span-6 lg:col-start-7">
            {[
              {
                t: "Strategy first",
                d: "We begin with your objectives, your customers and how your business actually works — so recommendations are grounded in what will make a difference.",
              },
              {
                t: "The right technology",
                d: "Platforms and tools are chosen to suit your needs and your team's capacity to manage them, not because they are fashionable.",
              },
              {
                t: "Creativity with purpose",
                d: "Design gives your business a distinctive, credible presence while keeping every page clear and easy to use.",
              },
            ].map((a, i) => (
              <Reveal key={a.t} delay={i * 90} className="border-l border-gold/40 pl-8">
                <h3 className="text-3xl text-ivory">{a.t}</h3>
                <p className="mt-3 leading-relaxed text-ivory/65">{a.d}</p>
              </Reveal>
            ))}
            <Reveal delay={300}>
              <Link href="/services" className="inline-flex items-center gap-2 font-semibold text-gold">
                <span className="link-underline">See how we can help</span> <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        title="Let's build something thoughtful together."
        text="Tell us about your business and where you'd like to take it."
        button="Let's Work Together"
      />
    </>
  );
}
