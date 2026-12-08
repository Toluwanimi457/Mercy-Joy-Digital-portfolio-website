import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/configuration/site";

type Variant = keyof typeof siteConfig.logo;

/**
 * Renders the official transparent logo. Always used on light backgrounds,
 * with no box behind it, and never stretched (width follows the aspect ratio).
 */
export function Logo({
  variant = "header",
  className = "",
  priority = false,
  height = 48,
  link = true,
}: {
  variant?: Variant;
  className?: string;
  priority?: boolean;
  height?: number;
  link?: boolean;
}) {
  const asset = siteConfig.logo[variant];
  const width = Math.round((height * asset.width) / asset.height);
  const img = (
    <Image
      src={asset.src}
      alt={siteConfig.name}
      width={width}
      height={height}
      priority={priority}
      sizes={`${width}px`}
      style={{ height, width: "auto" }}
    />
  );
  if (!link) return <span className={`inline-flex shrink-0 ${className}`}>{img}</span>;
  return (
    <Link href="/" aria-label={`${siteConfig.name} — home`} className={`inline-flex shrink-0 items-center ${className}`}>
      {img}
    </Link>
  );
}
