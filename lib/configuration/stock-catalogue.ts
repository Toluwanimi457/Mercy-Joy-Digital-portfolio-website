/**
 * STOCK IMAGES & VIDEO CATALOGUE
 * ─────────────────────────────────────────────────────────────
 * IMPORTANT — LICENSING:
 * Only add assets you have the rights to resell or redistribute
 * (your own photography/video, commissioned work you own, or assets
 * whose licence explicitly allows resale/redistribution). Do NOT add
 * images copied from other websites, and do NOT list free-library
 * images (e.g. Unsplash/Pexels) for sale: their licences prohibit
 * selling them unaltered.
 *
 * Add assets to `stockAssets`; put files in /public/stock/ (or use a
 * URL from your own storage). The catalogue page updates automatically.
 */

export const stockIndustries = [
  "Business & corporate",
  "Healthcare",
  "Real estate",
  "Technology",
  "Retail & ecommerce",
  "Hospitality & food",
  "Beauty & wellness",
  "Education",
  "Finance",
  "Lifestyle",
] as const;

export type StockIndustry = (typeof stockIndustries)[number];

export type StockAsset = {
  id: string;
  title: string;
  type: "image" | "video";
  industry: StockIndustry;
  tags: string[];
  preview: string; // image URL or poster frame for video
  videoPreview?: string; // short muted mp4 preview for videos
  licence: string; // e.g. "Commercial use, web and print, no resale"
};

export const stockAssets: StockAsset[] = [
  // Example shape (add only assets you hold resale/redistribution rights for):
  // {
  //   id: "hc-001",
  //   title: "Doctor consulting with patient",
  //   type: "image",
  //   industry: "Healthcare",
  //   tags: ["doctor", "consultation", "clinic"],
  //   preview: "/stock/hc-001-preview.jpg",
  //   licence: "Commercial use, web and print",
  // },
];

export const licensingInfo = [
  { t: "Clear rights", d: "Every asset is supplied with written licence terms: where it can be used, for how long, and any restrictions." },
  { t: "Commercial use", d: "Assets are cleared for business use on websites, apps, stores and marketing, unless stated otherwise." },
  { t: "Releases checked", d: "Images with identifiable people or private property carry model or property releases where required." },
  { t: "No copied content", d: "We never copy images from other websites or resell assets we don't have the rights to." },
];
