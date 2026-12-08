import Image from "next/image";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/configuration/site";
import { pageMetadata } from "@/lib/configuration/seo";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { CtaBand } from "@/components/shared/CtaBand";
import { TestimonialShowcase } from "@/components/testimonials/TestimonialShowcase";
import { TestimonialPlaceholders } from "@/components/testimonials/TestimonialPlaceholders";

export const metadata = pageMetadata({
  title: "Testimonials",
  description:
    "Words from the people Mercy Joy Digital works with. Only genuine, approved client testimonials are published.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  const has = testimonials.length > 0;
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title={
          <>
            Words From the People <em className="font-normal italic text-rose">We Work With.</em>
          </>
        }
        intro="Trust is earned project by project. Every testimonial on this page is genuine and published with the client's permission."
      />

      {has ? (
        <>
          <section className="py-24 md:py-32">
            <div className="container">
              <TestimonialShowcase items={testimonials} />
            </div>
          </section>
          {testimonials.length > 1 && (
            <section className="bg-ivory-deep py-24 md:py-32">
              <div className="container columns-1 gap-8 md:columns-2 lg:columns-3">
                {testimonials.map((t, i) => (
                  <Reveal key={i} delay={(i % 3) * 80} className="mb-8 break-inside-avoid bg-white p-8 shadow-sm">
                    <figure>
                      <Quote className="h-7 w-7 text-gold" aria-hidden="true" />
                      <blockquote className="mt-4 font-serif text-xl leading-snug text-charcoal">&ldquo;{t.quote}&rdquo;</blockquote>
                      <figcaption className="mt-6 flex items-center gap-3 border-t border-burgundy/10 pt-4 text-sm">
                        {t.photo && <Image src={t.photo} alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />}
                        <span>
                          {t.clientName && <span className="block font-semibold">{t.clientName}</span>}
                          <span className="text-charcoal/60">
                            {t.company ? `${t.company} · ` : ""}
                            {t.projectCategory}
                          </span>
                        </span>
                      </figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            </section>
          )}
        </>
      ) : (
        <section className="py-24 md:py-32">
          <div className="container">
            <div className="grid gap-12 lg:grid-cols-12">
              <Reveal className="lg:col-span-5">
                <p className="eyebrow text-burgundy">Coming soon</p>
                <h2 className="mt-6 text-display-md text-burgundy">Client feedback will be shared here.</h2>
              </Reveal>
              <Reveal delay={100} className="space-y-4 text-lg leading-relaxed text-charcoal/70 lg:col-span-6 lg:col-start-7 lg:pt-12">
                <p>
                  As projects are completed, we&apos;ll invite clients to share their experience. Names, companies and
                  photographs will only appear with their explicit permission.
                </p>
                <p>
                  We don&apos;t publish invented reviews, ratings or endorsements — the slots below are placeholders
                  and will be replaced with genuine testimonials.
                </p>
              </Reveal>
            </div>
            <div className="mt-20">
              <TestimonialPlaceholders count={3} />
            </div>
          </div>
        </section>
      )}

      <CtaBand
        title="Could your project be the next story we tell?"
        text="Share your goals and let's explore how we can help."
        button="Start Your Project"
      />
    </>
  );
}
