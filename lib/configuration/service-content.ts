/**
 * DETAILED SERVICE PAGE CONTENT
 * ─────────────────────────────────────────────────────────────
 * Sections, processes, tools and FAQs for each dedicated service page.
 * Edit freely. Remove any platform or tool you don't offer — the pages
 * update automatically. Never promise rankings, results or timelines.
 */
import type { Faq } from "./faq";

export type Section = { title: string; body: string; points?: string[] };
export type Step = { t: string; d: string };

export type Platform = {
  name: string;
  role: string; // what kind of tool it is — keeps builders, design tools and hosting distinct
  body: string;
  points: string[];
  tone: "plum" | "ivory" | "white" | "ink" | "rose";
};

export type ServiceContent = {
  sectionsHeading: string;
  sectionsIntro: string;
  sections: Section[];
  processHeading: string;
  process: Step[];
  tools?: { heading: string; intro: string; items: string[] };
  faqs: Faq[];
};

/* ── Website Design & Development: platforms and tools ───────── */
export const platforms: Platform[] = [
  {
    name: "WordPress",
    role: "Website platform and CMS",
    body: "The flexible choice for businesses that publish regularly or need custom features. We build, customise and look after WordPress sites you can update yourself.",
    points: ["Business websites", "Blog websites", "Ecommerce with WooCommerce", "Landing pages", "Theme and plugin customisation", "Redesigns and ongoing maintenance"],
    tone: "plum",
  },
  {
    name: "Wix",
    role: "Website builder",
    body: "A hosted builder that's quick to launch and easy to edit. We work across Wix's editors and add custom functionality where a project needs it.",
    points: ["Wix website design", "Wix Studio for agency-grade, responsive builds", "Wix Editor", "Wix Harmony, Wix's AI-assisted editor, and support for existing Wix Vibe sites", "Wix eCommerce stores", "Velo development for custom functionality"],
    tone: "ivory",
  },
  {
    name: "Shopify",
    role: "Ecommerce platform",
    body: "The dedicated platform for selling online. We build Shopify stores that make products easy to find, understand and buy.",
    points: ["Shopify store builds", "Product and collection pages", "Theme customisation", "Payments, shipping and apps set-up", "Conversion-focused store design"],
    tone: "ink",
  },
  {
    name: "Squarespace",
    role: "Website builder",
    body: "Polished, design-led templates that suit service businesses and portfolios. We customise Squarespace so it looks like your brand, not the template.",
    points: ["Business websites", "Portfolio websites", "Professional service websites", "Custom styling and responsive layouts"],
    tone: "white",
  },
  {
    name: "Figma",
    role: "Design and prototyping tool",
    body: "Where websites and apps are designed before they're built. You see and approve layouts and interactions before any development starts.",
    points: ["UI and UX design", "Website wireframes", "Clickable prototypes", "Mobile app interfaces", "Web application interfaces", "Design systems"],
    tone: "rose",
  },
  {
    name: "Vercel",
    role: "Hosting and deployment platform",
    body: "Where modern, custom-coded websites are hosted and published. Sites deploy straight from GitHub, so every update goes live safely and quickly.",
    points: ["Website deployment and hosting", "GitHub integration", "Preview links for every change", "Production releases and updates", "Custom domain set-up"],
    tone: "ink",
  },
  {
    name: "Canva",
    role: "Graphic design tool",
    body: "For on-brand visuals your team can keep editing. We create website graphics and marketing assets as Canva designs you can reuse.",
    points: ["Website graphics", "Marketing visuals", "Social media graphics", "Brand templates", "Promotional materials"],
    tone: "ivory",
  },
  {
    name: "Adobe Photoshop",
    role: "Image editing software",
    body: "For professional image editing and retouching, so the photos on your website look sharp and load quickly.",
    points: ["Image editing and retouching", "Website graphics", "Image optimisation for the web", "Creative visual assets", "Photo manipulation and compositing"],
    tone: "plum",
  },
];

export const additionalTechnologies = {
  body: "Some projects need more than a builder. We also work with custom code and integrations where they're the better fit, and we'll always recommend the simplest option that does the job.",
  items: ["Custom-coded websites (HTML, CSS, JavaScript)", "Next.js and React", "WooCommerce", "Google Analytics and Search Console", "Forms, booking and email integrations", "Domain and DNS set-up"],
};

export const serviceContent: Record<string, ServiceContent> = {
  "website-design-development": {
    sectionsHeading: "What we build",
    sectionsIntro: "From a single landing page to a full online store, every site is responsive, fast and easy for you to update.",
    sections: [
      { title: "Business and corporate websites", body: "A clear, credible website that explains what you do, who you help and how to get in touch." },
      { title: "Ecommerce websites", body: "Online stores with well-structured product pages, smooth checkout and the payment and shipping set-up you need." },
      { title: "Landing pages", body: "Focused pages for a campaign, product or service, built to turn visits into enquiries." },
      { title: "Redesigns", body: "A fresh look and better structure for an existing site, keeping the content and search value that already works." },
      { title: "Maintenance", body: "Updates, backups, fixes and small changes, so your site stays secure and current." },
    ],
    processHeading: "How a website project runs",
    process: [
      { t: "Discovery", d: "Your goals, audience, content and the platform that fits." },
      { t: "Design", d: "Layouts designed (often in Figma) and approved before building." },
      { t: "Build", d: "Development on the chosen platform, responsive on every device." },
      { t: "Test", d: "Speed, forms, links and accessibility checked before launch." },
      { t: "Launch and support", d: "Go live, a handover on how to edit it, and help afterwards." },
    ],
    faqs: [],
  },

  "search-engine-optimization": {
    sectionsHeading: "What our SEO covers",
    sectionsIntro: "SEO helps search engines understand your website and helps the right people find it. It's steady, ongoing work, and nobody can honestly guarantee a first-page ranking.",
    sections: [
      { title: "Technical SEO", body: "Making sure search engines can crawl and index your site: site structure, indexing, redirects, sitemaps, structured data and fixing errors." },
      { title: "On-page SEO", body: "Titles, descriptions, headings, internal links and page content aligned with what people actually search for." },
      { title: "Off-page SEO", body: "Building your site's reputation through relevant, quality mentions and links. No spammy link schemes." },
      { title: "Keyword research", body: "Finding the words and questions your customers use, and mapping them to the right pages." },
      { title: "Content optimisation", body: "Improving existing pages and planning new content so it answers real questions clearly." },
      { title: "Website SEO audits", body: "A full review of what's holding your site back, with fixes prioritised by likely impact and effort." },
      { title: "Website speed and performance", body: "Faster pages through image optimisation, cleaner code and better hosting set-up, which helps both visitors and search." },
      { title: "Local SEO", body: "Helping nearby customers find you, with consistent business details, local pages and a well-managed Google Business Profile." },
      { title: "SEO-friendly website structure", body: "Clear navigation, sensible URLs and page hierarchy, so both people and search engines can find their way around." },
      { title: "Search visibility monitoring", body: "Tracking rankings, traffic and search performance over time, with plain-language reports on what changed and why." },
    ],
    processHeading: "Our SEO process",
    process: [
      { t: "Website analysis", d: "A technical and content review of where your site stands today." },
      { t: "Keyword research", d: "The searches that matter for your business and audience." },
      { t: "SEO strategy", d: "A prioritised plan: what to fix, improve and create first." },
      { t: "Implementation", d: "Technical fixes, on-page improvements and content work." },
      { t: "Performance monitoring", d: "Tracking visibility and traffic, reported clearly." },
      { t: "Ongoing improvement", d: "Refining the plan as results and search behaviour change." },
    ],
    tools: { heading: "Tools we use", intro: "Industry-standard tools for research, auditing and reporting.", items: ["Google Search Console", "Google Analytics", "PageSpeed Insights", "Keyword research tools", "Site audit crawlers"] },
    faqs: [],
  },

  "google-business-profile": {
    sectionsHeading: "What we manage on your profile",
    sectionsIntro: "Google Business Profile, still widely known by its former name Google My Business (GMB), is often the first thing customers see when they search for you. We make sure it's complete, accurate and active.",
    sections: [
      { title: "Business Profile setup", body: "Creating and verifying your profile correctly from the start." },
      { title: "Profile optimisation", body: "Completing every relevant field with clear, accurate, helpful information." },
      { title: "Business information management", body: "Keeping your hours, contact details, address or service area and website consistent everywhere." },
      { title: "Business categories and services", body: "Choosing the most accurate categories and listing your services so you appear for the right searches." },
      { title: "Google Maps visibility", body: "Making sure customers can find and get directions to you on Google Maps." },
      { title: "Local SEO", body: "Aligning your profile with your website and other listings to strengthen local search signals." },
      { title: "Review and reputation management", body: "Encouraging genuine reviews and responding professionally. We never create or buy fake reviews." },
      { title: "Business photos and visual content", body: "Fresh, professional photos that show customers what to expect." },
      { title: "Profile updates and maintenance", body: "Regular posts, offers and updates that keep your profile active and current." },
      { title: "Performance insights", body: "Reporting on how customers find you and what actions they take: calls, website visits and direction requests." },
    ],
    processHeading: "How we work on your profile",
    process: [
      { t: "Audit", d: "Review your current profile and listings." },
      { t: "Fix and complete", d: "Correct information, categories and services." },
      { t: "Enrich", d: "Photos, descriptions, products and posts." },
      { t: "Maintain", d: "Regular updates and review responses." },
      { t: "Report", d: "Insights on how customers interact with you." },
    ],
    faqs: [],
  },

  "ai-integration-automation": {
    sectionsHeading: "Connected business systems",
    sectionsIntro: "AI-powered automation that connects your CRM and CMS, so customer information, enquiries, content and repetitive tasks move through connected workflows instead of copy-and-paste.",
    sections: [
      { title: "AI integration", body: "Putting AI to work where it saves time, with people kept in control.", points: ["AI-powered business tools", "AI assistants for your team", "AI agents for multi-step tasks", "Website chatbots", "Integrating AI into existing business processes"] },
      { title: "CRM automation", body: "Your customer relationship management system, keeping itself up to date.", points: ["Lead capture and management", "Customer information management", "Automatic lead assignment", "Follow-up automation", "Customer communication workflows", "CRM data synchronisation"] },
      { title: "CMS automation", body: "Your website's content management system, with less manual publishing.", points: ["Website content management", "Content publishing workflows", "Scheduled and bulk content updates", "Website data synchronisation", "CMS integrations"] },
    ],
    processHeading: "How an automation project runs",
    process: [
      { t: "Map", d: "Document how information moves through your business today." },
      { t: "Design", d: "Choose the tools and design the connected workflow." },
      { t: "Build", d: "Set up integrations, AI steps and automations." },
      { t: "Test", d: "Run with sample data and check every path." },
      { t: "Hand over", d: "Documentation, training and support." },
    ],
    tools: { heading: "Workflow automation tools", intro: "We choose the platform that fits your tools, volume and budget.", items: ["n8n", "Make", "Zapier", "API integrations", "Webhooks"] },
    faqs: [],
  },

  "stock-images-video": {
    sectionsHeading: "Visual assets for every kind of project",
    sectionsIntro: "Mercy Joy Digital helps businesses access relevant, professional visual assets for websites, mobile and web applications, online stores, marketing campaigns and other digital projects, across all industries.",
    sections: [
      { title: "Business stock photography", body: "Images suited to your industry, from healthcare and hospitality to finance, retail and technology." },
      { title: "Corporate and professional images", body: "Companies, teams, offices, professional services and visuals for business presentations." },
      { title: "Website and landing page images", body: "Hero images and visuals for service pages, About pages and landing pages." },
      { title: "Ecommerce and product images", body: "Visuals for online stores, product showcases and advertising." },
      { title: "Mobile app and web app images", body: "Visual resources for applications, dashboards, interfaces and digital products." },
      { title: "Marketing and advertising images", body: "Images for campaigns, social media, promotions and branding." },
      { title: "Stock videos", body: "Professional footage for website backgrounds, advertising, social media and other digital content." },
      { title: "Custom visual asset requests", body: "Tell us your industry, project and creative brief, and we'll source or arrange images and video to match." },
    ],
    processHeading: "How requesting assets works",
    process: [
      { t: "Browse or brief", d: "Search the catalogue or describe what you need." },
      { t: "Request", d: "Send a request for the assets or collection you want." },
      { t: "Licence confirmed", d: "We confirm the licence and usage rights in writing." },
      { t: "Delivery", d: "Files delivered in the sizes and formats you need." },
    ],
    faqs: [],
  },
};
