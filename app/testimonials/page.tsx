import { displayedTestimonials } from "@/lib/configuration/site";
import { pageMetadata } from "@/lib/configuration/seo";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBand } from "@/components/shared/CtaBand";
import { TestimonialGrid } from "@/components/testimonials/TestimonialGrid";
import { ReviewInvite } from "@/components/testimonials/ReviewInvite";
import { ReviewForm } from "@/components/testimonials/ReviewForm";

export const metadata = pageMetadata({
  title: "Testimonials",
  description:
    "Client experiences with Mercy Joy Digital. Worked with us? Leave a review of your website, SEO, Google Business Profile, AI automation or digital assets project.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  const { items } = displayedTestimonials();
  return (
    <>
      <PageHero title="Words that reflect our work." intro="Thoughtful digital solutions. Meaningful client experiences.">
        <div className="mt-10 flex flex-wrap gap-3 animate-fade-up [animation-delay:450ms]">
          <a href="#leave-a-review" className="btn-primary">
            Leave a review
          </a>
          <a href="/portfolio" className="btn-ghost">
            View our portfolio
          </a>
        </div>
      </PageHero>

      <section className="bg-base pb-28 pt-4 md:pb-36">
        <div className="container">
          {items.length > 0 ? <TestimonialGrid items={items} areExamples={false} /> : <ReviewInvite reviewHref="#leave-a-review" />}
        </div>
      </section>

      <section id="leave-a-review" className="scroll-mt-24 border-t border-line bg-ivory py-24 md:py-32" aria-labelledby="review-heading">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <h2 id="review-heading" className="text-display-md text-charcoal">
                Worked with us? Leave a review.
              </h2>
              <p className="mt-5 text-charcoal/70">
                Your feedback helps other businesses decide, and helps us keep improving. It takes about two minutes.
              </p>
              <ol className="mt-8 space-y-4 text-[0.95rem] text-charcoal/70">
                {["Rate your experience and write a few words.", "We check that the review is from a client.", "It appears on this page with your name, and company if you add one."].map((s, i) => (
                  <li key={s} className="grid grid-cols-[2rem_1fr] gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-burgundy/40 text-xs text-burgundy">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
              <p className="mt-8 text-sm text-charcoal/55">Your email address is never published.</p>
            </div>
          </div>
          <div className="lg:col-span-8">
            <ReviewForm />
          </div>
        </div>
      </section>

      <CtaBand title="Could your project be the next story we tell?" text="Share your goals and let's explore how we can help." button="Start a project" />
    </>
  );
}
