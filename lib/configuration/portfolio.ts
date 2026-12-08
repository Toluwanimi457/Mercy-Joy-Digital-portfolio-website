/**
 * PORTFOLIO
 * ─────────────────────────────────────────────────────────────
 * `isDemonstration: true` projects are concept pieces created to
 * show the type of work offered. They are labelled on the site as
 * demonstration projects and contain NO client names or results.
 *
 * To add a verified project: copy an entry, set isDemonstration to
 * false, and fill in real, client-approved details only.
 */

import { photos, type Photo } from "./images";

export type PortfolioCategory =
  | "Website Design & Development"
  | "SEO"
  | "Google Business Profile"
  | "AI Automation"
  | "Digital Assets";

export const portfolioCategories: PortfolioCategory[] = [
  "Website Design & Development",
  "SEO",
  "Google Business Profile",
  "AI Automation",
  "Digital Assets",
];

export type Project = {
  slug: string;
  title: string;
  category: PortfolioCategory;
  industry: string;
  isDemonstration: boolean;
  palette: { bg: string; accent: string; ink: string };
  mockup: "browser" | "phone" | "dashboard" | "grid";
  overview: string;
  challenge: string;
  strategy: string;
  solution: string;
  execution: string;
  results: string; // verified results only
  photo: Photo; // representative photo (Unsplash License) — replace with a real screenshot for verified work
  image?: string; // real screenshot path, when available
  liveUrl?: string;
};

const RESULTS_PLACEHOLDER =
  "This is a demonstration project, so no results are reported. Results will only be published for verified client projects, with the client's permission.";

export const projects: Project[] = [
  {
    slug: "concept-professional-services-website",
    photo: photos.pfServices,
    title: "Professional Services Website",
    category: "Website Design & Development",
    industry: "Professional services (concept)",
    isDemonstration: true,
    palette: { bg: "#1F2A2E", accent: "#C9A46A", ink: "#F5F1EA" },
    mockup: "browser",
    overview:
      "A concept website for a consultancy-style business that needs to communicate expertise quickly and convert visitors into consultation requests.",
    challenge:
      "Professional services sites often bury what the firm actually does beneath generic copy, leaving visitors unsure whether they are in the right place.",
    strategy:
      "Lead with a clear statement of who the firm helps, follow with service pathways, and keep a consultation CTA visible at every decision point.",
    solution:
      "An editorial layout with strong typographic hierarchy, service landing pages, a short enquiry form and a CMS for insights articles.",
    execution:
      "Wireframes, visual design, responsive build, CMS setup and accessibility checks — the standard sequence used on client website projects.",
    results: RESULTS_PLACEHOLDER,
  },
  {
    slug: "concept-boutique-ecommerce",
    photo: photos.pfEcommerce,
    title: "Boutique E-commerce Store",
    category: "Website Design & Development",
    industry: "Retail / e-commerce (concept)",
    isDemonstration: true,
    palette: { bg: "#F1E6DA", accent: "#8E4A5C", ink: "#2B1D22" },
    mockup: "phone",
    overview:
      "A mobile-first concept store for a small product brand, designed around product storytelling and a short path to checkout.",
    challenge: "Small online stores compete on trust: product photography, clear policies and a smooth mobile checkout.",
    strategy: "Design for mobile first, give each product room to breathe, and surface delivery and returns information early.",
    solution: "A clean storefront theme with collection pages, rich product pages and a simplified cart.",
    execution: "Platform selection, theme customisation, product data structure, payment and shipping configuration (concept).",
    results: RESULTS_PLACEHOLDER,
  },
  {
    slug: "concept-seo-audit-roadmap",
    photo: photos.pfSeo,
    title: "Technical SEO Audit & Roadmap",
    category: "SEO",
    industry: "Service business (concept)",
    isDemonstration: true,
    palette: { bg: "#F8F4EF", accent: "#542B45", ink: "#252126" },
    mockup: "dashboard",
    overview: "A demonstration of how an SEO audit is structured and turned into a prioritised improvement roadmap.",
    challenge: "Website owners often receive long audit reports with no clear sense of what to fix first.",
    strategy: "Group findings into crawl, content, performance and authority, then rank each by effort and expected impact.",
    solution: "A concise audit summary, a prioritised roadmap and a simple monthly reporting template.",
    execution: "Crawl review, indexing checks, page-speed review, on-page analysis and keyword mapping (concept).",
    results: RESULTS_PLACEHOLDER,
  },
  {
    slug: "concept-business-profile-optimization",
    photo: photos.gbpPrimary,
    title: "Business Profile Optimization",
    category: "Google Business Profile",
    industry: "Hospitality (concept)",
    isDemonstration: true,
    palette: { bg: "#E5C6C5", accent: "#542B45", ink: "#252126" },
    mockup: "phone",
    overview: "A concept showing a complete, well-maintained Google Business Profile and the routine that keeps it current.",
    challenge: "Incomplete profiles with outdated hours and few photos make an active business look inactive.",
    strategy: "Complete every relevant field, choose precise categories, and set a light weekly update routine.",
    solution: "A fully completed profile, photo plan, update calendar and review-response guidelines.",
    execution: "Profile audit, information correction, category review, image plan and response templates (concept).",
    results: RESULTS_PLACEHOLDER,
  },
  {
    slug: "concept-enquiry-automation",
    photo: photos.pfAutomation,
    title: "Enquiry-to-CRM Automation",
    category: "AI Automation",
    industry: "Agency / services (concept)",
    isDemonstration: true,
    palette: { bg: "#252126", accent: "#D3B47D", ink: "#F8F4EF" },
    mockup: "dashboard",
    overview:
      "A demonstration workflow in which website enquiries are captured, summarised by AI and routed into a CRM with a follow-up task.",
    challenge: "Enquiries arrive through several channels and are copied into a spreadsheet by hand, delaying replies.",
    strategy: "Capture once, enrich automatically, notify the right person and keep a human in charge of the reply.",
    solution: "Form → automation platform → AI summary → CRM record and task → team notification.",
    execution: "Workflow mapping, integration setup, prompt design, testing with sample data and documentation (concept).",
    results: RESULTS_PLACEHOLDER,
  },
  {
    slug: "concept-visual-asset-library",
    photo: photos.stockVideo,
    title: "Curated Visual Asset Library",
    category: "Digital Assets",
    industry: "Wellness brand (concept)",
    isDemonstration: true,
    palette: { bg: "#3F1F33", accent: "#E5C6C5", ink: "#F8F4EF" },
    mockup: "grid",
    overview: "A concept library of licensed images and short video clips curated around a consistent brand mood.",
    challenge: "Mixed imagery from different sources makes a brand look inconsistent and can create licensing risk.",
    strategy: "Define a visual direction first, then source only assets that match it and carry suitable commercial licences.",
    solution: "A tagged asset library with a licence record for each file and guidance on where each may be used.",
    execution: "Mood definition, sourcing, licence verification, organisation and handover (concept).",
    results: RESULTS_PLACEHOLDER,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
