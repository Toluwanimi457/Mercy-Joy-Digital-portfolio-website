"use client";

import Image, { type ImageLoaderProps } from "next/image";
import type { Photo as PhotoType } from "@/lib/configuration/images";

/** Serves Unsplash photos from Unsplash's own image CDN at the right size and format. */
function unsplashLoader({ src, width, quality }: ImageLoaderProps) {
  return `${src}?auto=format&fit=crop&w=${width}&q=${quality || 72}`;
}

/**
 * Responsive photograph that fills its parent (parent needs a size / aspect ratio).
 * Remote Unsplash photos use the Unsplash CDN; local photos use Next.js optimisation.
 */
export function Photo({
  photo,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  className = "",
}: {
  photo: PhotoType;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const remote = photo.src.startsWith("https://images.unsplash.com/");
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      priority={priority}
      loader={remote ? unsplashLoader : undefined}
      className={`object-cover ${className}`}
    />
  );
}
