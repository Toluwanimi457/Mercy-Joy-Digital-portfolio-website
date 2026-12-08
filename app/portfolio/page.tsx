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
        eyebrow="Portfolio"
        title={
          <>
            Selected Work. <em className="font-normal italic text-rose">Thoughtfully Executed.</em>
          </>
        }
        intro="Browse by service. Projects marked “Demonstration project” are concept pieces that show the type of work we deliver — they are not client work and report no results."
      />
      <section className="py-20 md:py-28">
        <div className="container">
          <PortfolioGrid />
        </div>
      </section>
      <CtaBand
        title="Have a project in mind?"
        text="Tell us what you're planning and we'll help you shape it."
        button="Start Your Project"
      />
    </>
  );
}
