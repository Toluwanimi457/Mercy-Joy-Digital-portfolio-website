import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";
import { getProject, projects } from "@/lib/configuration/portfolio";
import { pageMetadata } from "@/lib/configuration/seo";
import { Reveal } from "@/components/shared/Reveal";
import { CtaBand } from "@/components/shared/CtaBand";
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
    title: `${p.title}${p.isDemonstration ? " (Demonstration)" : ""}`,
    description: p.overview,
    path: `/portfolio/${p.slug}`,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const sections: [string, string][] = [
    ["Challenge", p.challenge],
    ["Strategy", p.strategy],
    ["Solution", p.solution],
    ["Execution", p.execution],
    ["Results", p.results],
  ];

  return (
    <>
      <section className="bg-ivory pb-16 pt-36 md:pt-44">
        <div className="container">
          <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm text-charcoal/60 hover:text-burgundy">
            <ArrowLeft className="h-4 w-4" /> Back to portfolio
          </Link>
          {p.isDemonstration && (
            <p className="mt-8 flex max-w-3xl items-start gap-3 border-l-2 border-gold bg-rose-light/50 px-5 py-4 text-sm text-charcoal/80">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-burgundy" />
              <span>
                <strong>Demonstration project.</strong> This is a concept created to illustrate our approach. It is not
                a client project and does not describe real outcomes.
              </span>
            </p>
          )}
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow text-burgundy">{p.category}</p>
              <h1 className="mt-6 text-display-lg text-burgundy">{p.title}</h1>
            </div>
            <dl className="grid grid-cols-2 gap-6 text-sm lg:col-span-4">
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-charcoal/50">Industry</dt>
                <dd className="mt-1 text-charcoal">{p.industry}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-charcoal/50">Service</dt>
                <dd className="mt-1 text-charcoal">{p.category}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <Reveal mask className="container">
        <ProjectVisual project={p} />
      </Reveal>

      <section className="py-24 md:py-32">
        <div className="container grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-charcoal/50">Project overview</h2>
            <p className="mt-6 font-serif text-3xl leading-snug text-burgundy">{p.overview}</p>
          </Reveal>
          <div className="lg:col-span-7 lg:col-start-6">
            {sections.map(([h, b], i) => (
              <Reveal key={h} delay={i * 60} className="grid gap-4 border-t border-burgundy/10 py-10 md:grid-cols-[10rem_1fr]">
                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  0{i + 1} · {h}
                </h3>
                <p className={`text-lg leading-relaxed ${h === "Results" && p.isDemonstration ? "italic text-charcoal/55" : "text-charcoal/80"}`}>{b}</p>
              </Reveal>
            ))}
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-outline mt-6">
                Visit live project <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </section>

      <CtaBand title="Let's Create Something Exceptional." button="Start Your Project" />
    </>
  );
}
