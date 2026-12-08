import { pageMetadata } from "@/lib/configuration/seo";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBand } from "@/components/shared/CtaBand";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";

export const metadata = pageMetadata({
  title: "Portfolio",
  description:
    "Selected website projects from the Mercy Joy Digital portfolio, including AR Homes, Alfred Health and Rush University System for Health.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        title="Selected work, thoughtfully executed."
        intro="Live websites from our portfolio. Filter by industry, open a project for details, or visit the site directly."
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
