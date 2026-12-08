import Link from "next/link";
import { siteConfig } from "@/lib/configuration/site";
import { photos } from "@/lib/configuration/images";
import { pageMetadata } from "@/lib/configuration/seo";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { CtaBand } from "@/components/shared/CtaBand";
import { Photo } from "@/components/shared/Photo";
import { FounderNote } from "@/components/home/FounderNote";
import { ScrollText } from "@/components/motion/ScrollText";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Meet Mercy Joy Digital, founded by Mercy Joy — a digital solutions business combining strategy, technology and creativity to help businesses build, improve and manage their online presence.",
  path: "/about",
});

const values = [
  { t: "Excellence", d: "Work held to a high standard, in the details you see and the ones you don't." },
  { t: "Integrity", d: "Honest advice and realistic expectations. If something won't help, we'll say so." },
  { t: "Innovation", d: "Modern tools and techniques, used where they genuinely make a difference." },
  { t: "Creativity", d: "Design that gives each business its own character instead of a template." },
  { t: "Clarity", d: "Plain-language updates at every stage, so you're never guessing." },
  { t: "Continuous improvement", d: "Measuring, learning and refining after launch, not just before it." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Thoughtful digital solutions, built around your vision."
        intro="Mercy Joy Digital helps businesses establish, improve and grow their online presence, with care, clarity and craft."
        photo={photos.aboutStory}
      />

      {/* Story */}
      <section className="bg-white py-28 md:py-40">
        <div className="container grid gap-10 lg:grid-cols-12">
          <p className="kicker lg:col-span-3 lg:pt-4">Our story</p>
          <div className="lg:col-span-9">
            <ScrollText
              className="font-serif text-[2rem] leading-[1.25] text-charcoal md:text-[2.75rem]"
              text="Founded by Mercy Joy, Mercy Joy Digital brings together digital marketing knowledge, online business expertise and practical technology to help businesses build, improve and manage their online presence."
            />
            <div className="mt-14 grid gap-8 text-lede text-charcoal/70 md:grid-cols-2">
              <p>
                Many businesses know they need a stronger online presence but find it fragmented: a website from one
                provider, search from another, scattered listings, and tools that don&apos;t talk to each other.
              </p>
              <p>
                We bring those pieces together under one roof, so you have a single, thoughtful partner for your
                website, your visibility and the systems behind them.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="grid md:grid-cols-2">
        <div className="bg-burgundy px-6 py-20 text-white md:px-14 md:py-28 lg:px-20">
          <h2 className="font-sans text-sm font-medium text-gold">Our mission</h2>
          <p className="mt-6 font-serif text-[2rem] leading-snug md:text-[2.5rem]">
            To help businesses make better use of digital technology through professional, practical and thoughtfully
            executed digital solutions.
          </p>
        </div>
        <div className="bg-ivory px-6 py-20 md:px-14 md:py-28 lg:px-20">
          <h2 className="font-sans text-sm font-medium text-burgundy">Our vision</h2>
          <p className="mt-6 font-serif text-[2rem] leading-snug text-charcoal md:text-[2.5rem]">
            To become a trusted digital solutions partner helping businesses create stronger and more sustainable
            digital experiences.
          </p>
        </div>
      </section>

      {/* Founder */}
      <section className="bg-white py-28 md:py-40">
        <div className="container">
          <FounderNote />
        </div>
      </section>

      {/* Values */}
      <section className="bg-ivory py-28 md:py-36" aria-labelledby="values-heading">
        <div className="container grid gap-12 lg:grid-cols-12">
          <h2 id="values-heading" className="text-display-lg text-charcoal lg:col-span-4">
            What we hold ourselves to
          </h2>
          <ul className="border-t border-charcoal/15 lg:col-span-8">
            {values.map((v) => (
              <li
                key={v.t}
                className="group grid gap-2 border-b border-charcoal/15 py-7 transition-colors duration-300 md:grid-cols-[1fr_1.3fr] md:gap-10"
              >
                <span className="font-serif text-[1.9rem] leading-tight text-charcoal transition-colors duration-300 group-hover:text-burgundy">
                  {v.t}
                </span>
                <span className="text-charcoal/65 md:pt-2">{v.d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-white py-28 md:py-40" aria-labelledby="approach-heading">
        <div className="container grid items-center gap-14 lg:grid-cols-12">
          <Reveal mask className="relative aspect-[4/5] overflow-hidden lg:col-span-5">
            <Photo photo={photos.aboutApproach} sizes="(min-width: 1024px) 40vw, 100vw" />
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 id="approach-heading" className="text-display-lg text-charcoal">
              Strategy first, then technology, then craft.
            </h2>
            <div className="mt-10 space-y-8">
              {[
                ["Strategy first", "We start with your goals, your customers and how your business actually works, so every recommendation is grounded in what will make a difference."],
                ["The right technology", "Platforms and tools are chosen for your needs and your team's capacity to run them, not because they're fashionable."],
                ["Craft with purpose", "Design gives you a distinctive, credible presence while keeping every page clear and easy to use."],
              ].map(([t, d]) => (
                <div key={t} className="border-l border-gold pl-6">
                  <h3 className="font-serif text-[1.7rem] text-charcoal">{t}</h3>
                  <p className="mt-2 text-charcoal/65">{d}</p>
                </div>
              ))}
            </div>
            <Link href="/services" className="btn-ghost mt-10">
              See what we offer
            </Link>
          </div>
        </div>
      </section>

      <CtaBand title="Let's build something thoughtful together." text="Tell us about your business and where you'd like to take it." button="Start a project" />
    </>
  );
}
