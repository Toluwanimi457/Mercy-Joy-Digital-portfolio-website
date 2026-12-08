"use client";

import { useState, type SyntheticEvent } from "react";
import { projectHost, projectImage, type Project } from "@/lib/configuration/portfolio";

/**
 * A project shown as its real homepage inside a minimal browser frame.
 * Uses the supplied screenshot, or a live capture of the site. While a live
 * capture is still being generated (or if it fails), a branded card is shown
 * instead and the capture is retried quietly in the background.
 */
export function ProjectVisual({ project, width = 1280 }: { project: Project; width?: number; sizes?: string }) {
  const base = projectImage(project, width);
  const live = !project.image;
  const [attempt, setAttempt] = useState(0);
  const [ready, setReady] = useState(!live);
  const [failed, setFailed] = useState(false);
  const src = live && attempt > 0 ? `${base}&r=${attempt}` : base;

  const onLoad = (e: SyntheticEvent<HTMLImageElement>) => {
    if (!live) return;
    // The capture service returns a small placeholder while it works.
    if (e.currentTarget.naturalWidth < 600) {
      if (attempt < 4) setTimeout(() => setAttempt((a) => a + 1), 4000);
      else setFailed(true);
      return;
    }
    setReady(true);
  };

  return (
    <div className="overflow-hidden rounded-md border border-line bg-base shadow-lift">
      <div className="flex items-center gap-2 border-b border-line bg-ivory px-4 py-2.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-charcoal/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-charcoal/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-charcoal/15" />
        <span className="ml-3 truncate text-xs text-charcoal/55">{projectHost(project)}</span>
      </div>
      <div className="relative aspect-[2/1] bg-ivory">
        {(!ready || failed) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-band p-8 text-center text-white">
            <span className="font-serif text-3xl md:text-4xl">{project.title}</span>
            <span className="text-sm text-white/70">{projectHost(project)}</span>
          </div>
        )}
        {!failed && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={src}
            alt={`Homepage of ${project.title} (${projectHost(project)})`}
            loading="lazy"
            decoding="async"
            onLoad={onLoad}
            onError={() => setFailed(true)}
            className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}
          />
        )}
      </div>
    </div>
  );
}
