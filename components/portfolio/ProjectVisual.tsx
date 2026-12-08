import Image from "next/image";
import type { Project } from "@/lib/configuration/portfolio";
import { BrowserFrame } from "@/components/shared/Mockups";
import { Photo } from "@/components/shared/Photo";

/**
 * Shows a real project screenshot in a browser frame when one is supplied;
 * otherwise a representative photograph for the project's service.
 */
export function ProjectVisual({ project, sizes = "(min-width: 768px) 50vw, 100vw" }: { project: Project; index?: number; sizes?: string }) {
  if (project.image) {
    return (
      <BrowserFrame url={project.liveUrl?.replace(/^https?:\/\//, "") || "project preview"}>
        <Image src={project.image} alt={`${project.title} — screenshot`} width={1600} height={1000} className="h-auto w-full" />
      </BrowserFrame>
    );
  }

  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-ivory-deep">
      <Photo photo={project.photo} sizes={sizes} />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-charcoal/25 to-transparent" />
    </div>
  );
}
