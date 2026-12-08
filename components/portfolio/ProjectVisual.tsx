"use client";

import { useState } from "react";
import { projectHost, projectImage, type Project } from "@/lib/configuration/portfolio";

/**
 * A project shown as its real homepage inside a minimal browser frame.
 * Uses the supplied screenshot, or a live capture of the site; falls back
 * to a typographic card if the capture isn't available.
 */
export function ProjectVisual({ project, width = 1280 }: { project: Project; width?: number; sizes?: string }) {
  const [failed, setFailed] = useState(false);
  const src = projectImage(project, width);

  return (
    <div className="overflow-hidden rounded-md border border-line bg-white shadow-lift">
      <div className="flex items-center gap-2 border-b border-line bg-ivory px-4 py-2.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-charcoal/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-charcoal/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-charcoal/15" />
        <span className="ml-3 truncate text-xs text-charcoal/55">{projectHost(project)}</span>
      </div>
      <div className="relative aspect-[16/10] bg-ivory">
        {failed ? (
          <div className="flex h-full flex-col items-center justify-center gap-2 bg-burgundy p-8 text-center text-white">
            <span className="font-serif text-4xl">{project.title}</span>
            <span className="text-sm text-white/70">{projectHost(project)}</span>
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={`Homepage of ${project.title} (${projectHost(project)})`}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        )}
      </div>
    </div>
  );
}
