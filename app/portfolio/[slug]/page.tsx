import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProject, projectHost, projects } from "@/lib/configuration/portfolio";
import { pageMetadata } from "@/lib/configuration/seo";
import { CtaBand } from "@/components/shared/CtaBand";
import { ProjectVisual } from "@/components/portfolio/ProjectVisual";
import { Magnetic } from "@/components/motion/Magnetic";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return pageMetadata({ title: `${p.title} — Portfolio`, description: p.about, path: `/portfolio/${p.slug}` });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];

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
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="text-display-xl text-charcoal lg:col-span-8">
              <span className="line-mask">
                <span style={{ ["--d" as string]: "100ms" }}>{p.title}</span>
              </span>
            </h1>
            <div className="lg:col-span-4 lg:pb-3 lg:text-right">
              <Magnetic>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-primary !px-8 !py-4">
                  View project<span className="sr-only"> (opens {projectHost(p)} in a new tab)</span>
                </a>
              </Magnetic>
            </div>
          </div>
          <dl className="mt-12 grid gap-6 border-y border-line py-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-charcoal/55">Industry</dt>
              <dd className="mt-1 text-charcoal">{p.industry}</dd>
            </div>
            <div>
              <dt className="text-charcoal/55">Location</dt>
              <dd className="mt-1 text-charcoal">{p.location}</dd>
            </div>
            <div>
              <dt className="text-charcoal/55">Website</dt>
              <dd className="mt-1">
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="link-line pb-0.5 text-burgundy">
                  {projectHost(p)}
                </a>
              </dd>
            </div>
            {p.role && (
              <div>
                <dt className="text-charcoal/55">Our role</dt>
                <dd className="mt-1 text-charcoal">{p.role}</dd>
              </div>
            )}
          </dl>
        </div>
        <div className="container mt-12">
          <a href={p.url} target="_blank" rel="noopener noreferrer" data-cursor="Visit" className="block" aria-label={`Visit ${p.title}`}>
            <ProjectVisual project={p} width={1600} />
          </a>
        </div>
      </section>

      <section className="bg-white py-24 md:py-32">
        <div className="container grid gap-14 lg:grid-cols-12">
          <p className="font-serif text-[1.9rem] leading-[1.3] text-charcoal md:text-[2.4rem] lg:col-span-7">{p.about}</p>
          <div className="lg:col-span-4 lg:col-start-9">
            {p.highlights && p.highlights.length > 0 && (
              <>
                <h2 className="font-sans text-sm font-semibold text-charcoal">What the site does for its visitors</h2>
                <ul className="mt-4 border-t border-line">
                  {p.highlights.map((h) => (
                    <li key={h} className="border-b border-line py-3.5 text-charcoal/75">
                      {h}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {p.services.length > 0 && (
              <>
                <h2 className="mt-10 font-sans text-sm font-semibold text-charcoal">Services provided</h2>
                <p className="mt-2 text-charcoal/75">{p.services.join(", ")}</p>
              </>
            )}
          </div>
        </div>
      </section>

      {projects.length > 1 && (
        <Link href={`/portfolio/${next.slug}`} data-cursor="Next" className="group block border-t border-line bg-ivory">
          <div className="container grid items-center gap-8 py-16 md:grid-cols-12 md:py-24">
            <div className="md:col-span-6">
              <p className="text-sm text-charcoal/55">Next project</p>
              <p className="mt-3 font-serif text-display-md text-charcoal transition-colors duration-300 group-hover:text-burgundy">{next.title}</p>
              <p className="mt-2 text-sm text-charcoal/60">{next.industry}</p>
            </div>
            <div className="md:col-span-5 md:col-start-8">
              <div className="transition-transform duration-[900ms] ease-expo group-hover:-translate-y-1.5">
                <ProjectVisual project={next} width={900} />
              </div>
            </div>
          </div>
        </Link>
      )}

      <CtaBand title="Want a website like this for your business?" text="Tell us what you need and we'll reply by email." button="Start a project" />
    </>
  );
}
