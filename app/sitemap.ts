import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/configuration/site";
import { services } from "@/lib/configuration/services";
import { projects } from "@/lib/configuration/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date();
  const main = ["", "/about", "/services", "/testimonials", "/portfolio", "/faq", "/contact"].map((p, i) => ({
    url: `${base}${p}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: i === 0 ? 1 : 0.8,
  }));
  return [
    ...main,
    ...services.map((s) => ({ url: `${base}/services/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...projects.map((p) => ({ url: `${base}/portfolio/${p.slug}`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.5 })),
    { url: `${base}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms-of-use`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];
}
