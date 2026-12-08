import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/configuration/site";

type Variant = "main" | "mainOnDark" | "compact";

/**
 * Renders the transparent logo asset defined in siteConfig.logo.
 * No background box is placed behind the logo.
 */
export function Logo({
  variant = "main",
  className = "",
  priority = false,
  height = 44,
}: {
  variant?: Variant;
  className?: string;
  priority?: boolean;
  height?: number;
}) {
  const { logo } = siteConfig;
  const src = logo[variant];
  const isCompact = variant === "compact";
  const ratio = isCompact ? 1 : logo.width / logo.height;
  const width = Math.round(height * ratio);

  return (
    <Link href="/" aria-label={`${siteConfig.name} — home`} className={`inline-flex shrink-0 items-center ${className}`}>
      <Image
        src={src}
        alt={siteConfig.name}
        width={width}
        height={height}
        priority={priority}
        unoptimized={src.endsWith(".svg")}
        style={{ height, width: "auto" }}
      />
    </Link>
  );
}
