import { photos, type Photo } from "./images";

export type Service = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  footerLabel: string;
  formValue: string;
  kicker: string;
  description: string;
  intro: string;
  benefits: string[];
  includes: string[];
  details: { heading: string; body: string }[];
  visual: "browser" | "search" | "profile" | "flow" | "gallery";
  /** One plain sentence: who it's for / what you get. */
  short: string;
  /** Starting price shown on the site, e.g. "$450". Leave "" to show "Quote on request". */
  startingPrice: string;
  /** What the price covers, e.g. "per project", "per month". */
  priceUnit: string;
  photo: Photo;
};

export const services: Service[] = [
  {
    slug: "website-design-development",
    short: "A fast, credible website your team can update without a developer.",
    startingPrice: "",
    priceUnit: "per project",
    photo: photos.webPrimary,
    footerLabel: "Website Design & Development",
    number: "01",
    title: "Website Design & Development",
    shortTitle: "Websites",
    formValue: "Website Design & Development",
    kicker: "Design · Build · Maintain",
    description:
      "Professional, responsive websites built on the platform that fits your business — from WordPress and Shopify to custom-coded sites.",
    intro:
      "Your website is often the first conversation a customer has with your business. We design and build sites that look considered, load quickly, work on every screen and remain easy for your team to manage.",
    benefits: ["A credible first impression.", "Mobile-friendly by default.", "Easy for you to update."],
    includes: [
      "Business websites",
      "Corporate websites",
      "E-commerce websites",
      "Landing pages",
      "Website redesign",
      "Responsive development",
      "CMS integration",
      "Website maintenance",
    ],
    details: [
      {
        heading: "The right platform, not a default one",
        body: "WordPress, Shopify or a custom-coded build — we recommend the platform based on how your business sells, publishes and grows, and explain the trade-offs clearly before work begins.",
      },
      {
        heading: "Designed for clarity and conversion",
        body: "Structure, typography and calls to action are planned around what visitors need to do, so the site guides people towards an enquiry or a purchase.",
      },
      {
        heading: "Handover you can work with",
        body: "Where a CMS is part of the project, we set it up so that everyday updates — text, images, products, posts — can be made by your team without touching code.",
      },
    ],
    visual: "browser",
  },
  {
    slug: "search-engine-optimization",
    short: "Fix what stops search engines understanding your site, then build visibility month by month.",
    startingPrice: "",
    priceUnit: "per month",
    photo: photos.seoPrimary,
    footerLabel: "SEO",
    number: "02",
    title: "Search Engine Optimization (SEO)",
    shortTitle: "SEO",
    formValue: "Search Engine Optimization",
    kicker: "Technical · On-page · Off-page",
    description:
      "Technical, on-page and off-page SEO that helps search engines understand your website and helps the right people find it.",
    intro:
      "SEO is the ongoing work of making a website easy for search engines to crawl, understand and trust — and genuinely useful to the people searching. We focus on sound foundations and transparent reporting.",
    benefits: ["More discoverable online.", "A healthier, faster website.", "Clear reporting on progress."],
    includes: [
      "Technical SEO",
      "On-page SEO",
      "Off-page SEO",
      "Keyword research",
      "Website audits",
      "Content optimization",
      "SEO reporting",
      "Performance monitoring",
    ],
    details: [
      {
        heading: "Start with an honest audit",
        body: "We review crawlability, indexing, page speed, structure and content to identify what is holding the site back, and prioritise fixes by likely impact.",
      },
      {
        heading: "Content that answers real searches",
        body: "Keyword research shapes page structure and content so that each page has a clear purpose and matches what people are actually looking for.",
      },
      {
        heading: "Reporting without jargon",
        body: "Regular reports explain what was done, what changed and what comes next. SEO takes time, and no one can honestly guarantee a specific ranking — we will never claim otherwise.",
      },
    ],
    visual: "search",
  },
  {
    slug: "google-business-profile",
    short: "A complete, accurate profile so people who find you on Google can contact or visit you.",
    startingPrice: "",
    priceUnit: "one-off setup",
    photo: photos.gbpPrimary,
    footerLabel: "Google Business Profile",
    number: "03",
    title: "Google Business Profile (GMB)",
    shortTitle: "Google Business Profile",
    formValue: "Google Business Profile",
    kicker: "Setup · Optimize · Manage",
    description:
      "Setup, optimization and ongoing management of your Google Business Profile — formerly known as Google My Business (GMB).",
    intro:
      "For many customers, your Google Business Profile is the first thing they see — before your website. We make sure it is complete, accurate and actively maintained.",
    benefits: [
      "Easier to find on Google Maps.",
      "Accurate business information.",
      "A more trustworthy first impression.",
    ],
    includes: [
      "Profile setup",
      "Profile optimization",
      "Business information management",
      "Category optimization",
      "Image and update management",
      "Review management",
      "Profile performance monitoring",
    ],
    details: [
      {
        heading: "Complete and consistent",
        body: "Hours, services, categories, descriptions and contact details are set up accurately and kept consistent with your website and other listings.",
      },
      {
        heading: "An active, current presence",
        body: "Fresh photos and regular updates show customers the business is active. We plan and publish these on a schedule agreed with you.",
      },
      {
        heading: "Thoughtful review management",
        body: "We help you respond to reviews professionally and consistently. We do not create, buy or solicit fake reviews — they breach Google's policies and damage trust.",
      },
    ],
    visual: "profile",
  },
  {
    slug: "ai-integration-automation",
    short: "Enquiries, customer details and routine admin flowing between your tools without copy-paste.",
    startingPrice: "",
    priceUnit: "per project",
    photo: photos.aiPrimary,
    footerLabel: "AI Integration & Automation",
    number: "04",
    title: "AI Integration & Business Automation",
    shortTitle: "AI & Automation",
    formValue: "AI Integration & Business Automation",
    kicker: "Connect · Automate · Simplify",
    description:
      "AI-powered automation that connects your CRM and CMS, so enquiries, customer information, content and repetitive tasks flow through connected workflows.",
    intro:
      "Many businesses lose hours to copying information between tools and chasing enquiries manually. We connect your systems and introduce AI where it genuinely saves time — with people kept in control.",
    benefits: ["Less manual admin.", "Faster lead follow-up.", "Systems that talk to each other."],
    includes: [
      "AI integration",
      "CRM integration",
      "CMS integration",
      "Workflow automation",
      "Lead management",
      "Automated enquiry handling",
      "AI-assisted business processes",
      "Repetitive task automation",
    ],
    details: [
      {
        heading: "Map the workflow first",
        body: "We document how information currently moves through your business, then identify the steps that are repetitive, error-prone or slow.",
      },
      {
        heading: "Connected systems",
        body: "Website forms, CRM, CMS, email and other tools are connected so that an enquiry is captured once and reaches the right place automatically.",
      },
      {
        heading: "Responsible AI",
        body: "AI assistants, summaries and drafting tools are introduced with clear boundaries, human review where it matters, and attention to how customer data is handled.",
      },
    ],
    visual: "flow",
  },
  {
    slug: "stock-images-video",
    short: "Licensed photos and video chosen for your industry, with the usage rights spelled out.",
    startingPrice: "",
    priceUnit: "per request",
    photo: photos.stockPrimary,
    footerLabel: "Stock Images & Video",
    number: "05",
    title: "Stock Images & Video Solutions",
    shortTitle: "Images & Video",
    formValue: "Stock Images & Video Solutions",
    kicker: "Source · License · Deliver",
    description:
      "Relevant, professional, properly licensed images and videos for websites, apps, online stores and marketing — across all industries.",
    intro:
      "The right visuals make a business look credible and current. We source and supply imagery and footage suited to your industry, with the licensing explained clearly so you know exactly how you may use it.",
    benefits: ["Visuals that match your industry.", "Clear licensing.", "Custom requests available."],
    includes: [
      "Stock photography",
      "Stock video",
      "Commercially licensed imagery",
      "Website visual assets",
      "E-commerce imagery",
      "Marketing visuals",
      "Custom image and video requests",
    ],
    details: [
      {
        heading: "Licensing, explained plainly",
        body: "Every asset is supplied with its licence terms. Before you use it, you will know whether it is cleared for commercial use, where it may appear (web, print, social, advertising), whether attribution is required, and any restrictions — for example on logos, trademarks or sensitive uses.",
      },
      {
        heading: "Rights and releases",
        body: "Commercial imagery featuring identifiable people or private property should carry model or property releases. We check for these and flag any asset that is suitable for editorial use only.",
      },
      {
        heading: "Custom requests",
        body: "When stock does not fit, we can scope a custom image or video request. Usage rights for custom work are agreed in writing as part of the project.",
      },
    ],
    visual: "gallery",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export const formServiceOptions = [
  ...services.map((s) => s.formValue),
  "Multiple Services",
  "Other",
] as const;

/** Price text for a service: "From $X" or "Quote on request". */
export function priceLabel(s: { startingPrice: string }) {
  return s.startingPrice ? `From ${s.startingPrice}` : "Quote on request";
}
