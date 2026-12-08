/**
 * PORTFOLIO
 * ─────────────────────────────────────────────────────────────
 * Real websites supplied by Mercy Joy Digital.
 *
 * To add a project: copy an entry and fill in the fields.
 *  - `role`      What Mercy Joy Digital did on the project (e.g. "WordPress
 *                development and redesign"). Leave "" until confirmed —
 *                the site then shows the organisation and link only.
 *  - `services`  Which services were provided (used for the filter chips).
 *  - `image`     Optional screenshot in /public/images/portfolio/. If empty,
 *                a live screenshot of `url` is generated automatically.
 * Never add results, statistics or testimonials that aren't verified.
 */

export type Project = {
  slug: string;
  title: string; // organisation / site name
  url: string;
  industry: string; // used for filtering
  location: string;
  about: string; // factual description of the organisation and site
  role: string; // Mercy Joy Digital's contribution — "" until confirmed
  services: string[];
  highlights?: string[]; // what the site does for its visitors (factual)
  image?: string;
};

export const projects: Project[] = [
  {
    slug: "m-scott-construction",
    title: "M Scott Construction",
    url: "https://mscottconstruction.com/",
    industry: "Construction",
    location: "Katy, Texas, United States",
    about:
      "M Scott Construction is a family-owned commercial construction contractor in Texas, delivering new construction, renovations, expansions, pre-construction and construction management for K-12 schools, assisted living facilities and retail clients.",
    role: "Website design",
    services: ["Website Design & Development"],
    highlights: ["Browse completed construction projects", "Explore services and the company's process", "Contact the team to start a project"],
  },
  {
    slug: "ar-homes",
    image: "/images/portfolio/ar-homes.jpg",
    title: "AR Homes",
    url: "https://www.arhomes.com/",
    industry: "Real estate & home building",
    location: "United States",
    about:
      "AR Homes is a custom luxury home builder with a network of independently owned builders across several US states. The website showcases home designs and plans, model homes and the builder network.",
    role: "",
    services: [],
    highlights: ["Browse custom home designs and plans", "Model home tours", "Find a local builder and get in touch"],
  },
  {
    slug: "alfred-health",
    image: "/images/portfolio/alfred-health.jpg",
    title: "Alfred Health",
    url: "https://www.alfredhealth.org.au/",
    industry: "Healthcare",
    location: "Victoria, Australia",
    about:
      "Alfred Health, now presented as Bayside Health | Alfred, is a major health service in Victoria, Australia, with campuses including The Alfred in Melbourne, Caulfield and Sandringham. The website serves patients, families, health professionals and job seekers.",
    role: "",
    services: [],
    highlights: ["Hospital and service information", "Research and careers", "Donations"],
  },
  {
    slug: "rush",
    image: "/images/portfolio/rush.jpg",
    title: "Rush University System for Health",
    url: "https://www.rush.edu/",
    industry: "Healthcare",
    location: "Chicago, Illinois, United States",
    about:
      "Rush University System for Health brings together Rush University Medical Center, Rush Copley Medical Center, Rush Oak Park Hospital and Rush University. The website helps patients find doctors and locations and schedule appointments, and serves professionals, students and job candidates.",
    role: "",
    services: [],
    highlights: ["Find a doctor or location", "Appointment scheduling", "Education and careers"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function projectIndustries() {
  return Array.from(new Set(projects.map((p) => p.industry)));
}

/** Screenshot for a project: the supplied image, or a live capture of the site. */
export function projectImage(p: Project, width = 1280) {
  if (p.image) return p.image;
  return `https://s.wordpress.com/mshots/v1/${encodeURIComponent(p.url)}?w=${width}&h=${Math.round(width * 0.625)}`;
}

export function projectHost(p: Project) {
  return p.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}
