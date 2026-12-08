import { faqs } from "@/lib/configuration/faq";
import { pageMetadata } from "@/lib/configuration/seo";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBand } from "@/components/shared/CtaBand";
import { JsonLd } from "@/components/shared/JsonLd";
import { FaqExplorer } from "@/components/shared/FaqExplorer";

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
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <PageHero title="Questions? We've got answers." intro="Search or browse by topic. If your question isn't here, send it to us and we'll answer it personally." />
      <section className="bg-white pb-28 pt-4 md:pb-36">
        <div className="container">
          <FaqExplorer faqs={faqs} />
        </div>
      </section>
      <CtaBand title="Still have questions?" text="Send us a message and we'll be glad to help." button="Get in touch" />
    </>
  );
}
