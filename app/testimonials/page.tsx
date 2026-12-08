import { displayedTestimonials } from "@/lib/configuration/site";
import { pageMetadata } from "@/lib/configuration/seo";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBand } from "@/components/shared/CtaBand";
import { ExampleNotice, TestimonialGrid } from "@/components/testimonials/TestimonialGrid";

export const metadata = pageMetadata({
  title: "Testimonials",
  description:
    "Client experiences with Mercy Joy Digital — thoughtful digital solutions across websites, SEO, Google Business Profile, AI automation and digital assets.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  const { items, areExamples } = displayedTestimonials();
  return (
    <>
      <PageHero
        eyebrow="Client experiences"
        title={
          <>
            Words That Reflect <em className="font-normal italic text-rose">Our Work.</em>
          </>
        }
        intro="Thoughtful digital solutions. Meaningful client experiences."
      />

      <section className="bg-ivory-deep py-20 md:py-28">
        <div className="container">
          {areExamples && <ExampleNotice className="mb-12" />}
          <TestimonialGrid items={items} areExamples={areExamples} />
        </div>
      </section>

      <CtaBand
        title="Could your project be the next story we tell?"
        text="Share your goals and let's explore how we can help."
        button="Start Your Project"
      />
    </>
  );
}
