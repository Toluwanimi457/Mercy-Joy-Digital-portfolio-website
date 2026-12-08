import type { ReactNode } from "react";
import type { Photo as PhotoType } from "@/lib/configuration/images";
import { Photo } from "@/components/shared/Photo";
import { Parallax } from "@/components/motion/Parallax";

/** Light editorial page header: large title, short intro, optional wide photograph with parallax. */
export function PageHero({
  label,
  title,
  intro,
  photo,
  children,
}: {
  label?: string;
  title: string;
  intro?: string;
  photo?: PhotoType;
  children?: ReactNode;
}) {
  return (
    <section className="bg-white pt-[120px] md:pt-[150px]">
      <div className="container">
        {label && <p className="kicker mb-6 animate-fade-up">{label}</p>}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h1 className="text-display-xl text-charcoal lg:col-span-8">
            <span className="line-mask">
              <span style={{ ["--d" as string]: "100ms" }}>{title}</span>
            </span>
          </h1>
          {intro && (
            <p className="text-lede text-charcoal/65 animate-fade-up [animation-delay:350ms] lg:col-span-4 lg:pb-3">{intro}</p>
          )}
        </div>
        {children}
      </div>
      {photo ? (
        <div className="container mt-14 md:mt-20">
          <div className="relative aspect-[16/9] overflow-hidden md:aspect-[21/9]">
            <Parallax speed={0.1}>
              <Photo photo={photo} priority sizes="100vw" />
            </Parallax>
          </div>
        </div>
      ) : (
        <div className="container mt-16 md:mt-20">
          <div className="h-px bg-line" />
        </div>
      )}
    </section>
  );
}
