import { faqs } from "@/lib/configuration/faq";
import { pageMetadata } from "@/lib/configuration/seo";
import { PageHero } from "@/components/shared/PageHero";
import { Accordion } from "@/components/shared/Accordion";
import { CtaBand } from "@/components/shared/CtaBand";
import { JsonLd } from "@/components/shared/JsonLd";
import { Reveal } from "@/components/shared/Reveal";

export const metadata = pageMetadata({
  title: "FAQ",
  description:
    "Answers to common questions about Mercy Joy Digital's website, SEO, Google Business Profile, AI automation and stock image and video services.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <PageHero
        eyebrow="FAQ"
        title={
          <>
            Questions? <em className="font-normal italic text-rose">We&apos;ve Got Answers.</em>
          </>
        }
        intro="Everything you might want to know before starting a project. If your question isn't here, we're happy to help."
      />
      <section className="py-20 md:py-28">
        <div className="container grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="text-sm leading-relaxed text-charcoal/60 lg:sticky lg:top-32">
              {faqs.length} questions about our services, process and how to get in touch.
            </p>
          </Reveal>
          <div className="lg:col-span-9">
            <Accordion items={faqs} />
          </div>
        </div>
      </section>
      <CtaBand
        title="Still Have Questions?"
        text="Send us a message and we'll be glad to help."
        button="Get in Touch"
      />
    </>
  );
}
