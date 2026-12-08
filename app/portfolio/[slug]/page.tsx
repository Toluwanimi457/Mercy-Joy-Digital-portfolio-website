import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProject, projects } from "@/lib/configuration/portfolio";
import { pageMetadata } from "@/lib/configuration/seo";
import { CtaBand } from "@/components/shared/CtaBand";
import { Photo } from "@/components/shared/Photo";
import { Parallax } from "@/components/motion/Parallax";
import { ProjectVisual } from "@/components/portfolio/ProjectVisual";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return pageMetadata({
    title: `${p.title}${p.isDemonstration ? " (Concept)" : ""}`,
    description: p.overview,
    path: `/portfolio/${p.slug}`,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];

  const sections: [string, string][] = [
    ["The challenge", p.challenge],
    ["Strategy", p.strategy],
    ["Solution", p.solution],
    ["Execution", p.execution],
    ["Results", p.results],
  ];

  return (
    <>
      <section className="bg-white pt-[120px] md:pt-[150px]">
        <div className="container">
          <nav aria-label="Breadcrumb" className="text-sm text-charcoal/55">
            <Link href="/portfolio" className="link-line pb-0.5 hover:text-burgundy">
              Portfolio
            </Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-charcoal">{p.title}</span>
          </nav>
          <h1 className="mt-8 max-w-5xl text-display-xl text-charcoal">
            <span className="line-mask">
              <span style={{ ["--d" as string]: "100ms" }}>{p.title}</span>
            </span>
          </h1>
          <dl className="mt-12 grid gap-6 border-y border-line py-6 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-charcoal/55">Service</dt>
              <dd className="mt-1 text-charcoal">{p.category}</dd>
            </div>
            <div>
              <dt className="text-charcoal/55">Industry</dt>
              <dd className="mt-1 text-charcoal">{p.industry.replace(" (concept)", "")}</dd>
            </div>
            <div>
              <dt className="text-charcoal/55">Type</dt>
              <dd className="mt-1 text-charcoal">{p.isDemonstration ? "Concept project, not client work" : "Client project"}</dd>
            </div>
          </dl>
        </div>
        <div className="container mt-12">
          {p.image ? (
            <ProjectVisual project={p} />
          ) : (
            <div className="relative aspect-[16/9] overflow-hidden md:aspect-[21/9]">
              <Parallax speed={0.1}>
                <Photo photo={p.photo} priority sizes="100vw" />
              </Parallax>
            </div>
          )}
        </div>
      </section>

      <section className="bg-white py-24 md:py-36">
        <div className="container grid gap-14 lg:grid-cols-12">
          <p className="font-serif text-[1.9rem] leading-[1.3] text-charcoal md:text-[2.4rem] lg:col-span-5">{p.overview}</p>
          <div className="lg:col-span-6 lg:col-start-7">
            {sections.map(([h, b]) => (
              <div key={h} className="grid gap-3 border-t border-line py-8 md:grid-cols-[9rem_1fr] md:gap-8">
                <h2 className="font-sans text-sm font-semibold text-charcoal">{h}</h2>
                <p className={`leading-relaxed ${h === "Results" && p.isDemonstration ? "italic text-charcoal/55" : "text-charcoal/75"}`}>{b}</p>
              </div>
            ))}
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-6">
                Visit the live site
              </a>
            )}
          </div>
        </div>
      </section>

      <Link href={`/portfolio/${next.slug}`} data-cursor="Next" className="group block border-t border-line bg-ivory">
        <div className="container grid items-center gap-8 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <p className="text-sm text-charcoal/55">Next project</p>
            <p className="mt-3 font-serif text-display-md text-charcoal transition-colors duration-300 group-hover:text-burgundy">{next.title}</p>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden md:col-span-4 md:col-start-9">
            <div className="absolute inset-0 transition-transform duration-[1200ms] ease-expo group-hover:scale-105">
              <Photo photo={next.photo} sizes="(min-width: 768px) 30vw, 100vw" />
            </div>
          </div>
        </div>
      </Link>

      <CtaBand title="Let's create something exceptional." button="Start a project" />
    </>
  );
}
