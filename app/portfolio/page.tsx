import { pageMetadata } from "@/lib/configuration/seo";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBand } from "@/components/shared/CtaBand";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";

export const metadata = pageMetadata({
  title: "Portfolio",
  description:
    "Selected work from Mercy Joy Digital across website design, SEO, Google Business Profile, AI automation and digital assets.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        title="Selected work, thoughtfully executed."
        intro="Browse by service. Projects marked “Concept” show the kind of work we deliver while client case studies are being prepared."
      />
      <section className="bg-white pb-28 pt-6 md:pb-40">
        <div className="container">
          <PortfolioGrid />
        </div>
      </section>
      <CtaBand title="Have a project in mind?" text="Tell us what you're planning and we'll help you shape it." button="Start a project" />
    </>
  );
}
