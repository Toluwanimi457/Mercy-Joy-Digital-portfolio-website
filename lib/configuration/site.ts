/**
 * ─────────────────────────────────────────────────────────────
 *  MERCY JOY DIGITAL — CENTRAL SITE CONFIGURATION
 * ─────────────────────────────────────────────────────────────
 *  Edit this file to update brand details, logo assets, contact
 *  information, social links, testimonials, portfolio projects
 *  and chatbot settings. Contact values can also be supplied via
 *  environment variables (see .env.example), which take priority.
 *
 *  Rule of thumb: never add invented information. Anything that
 *  is not confirmed stays empty and the site shows a labelled
 *  placeholder instead.
 * ─────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  name: "Mercy Joy Digital",
  shortName: "MJ Digital",
  founder: "Mercy Joy",
  tagline: "Building Better Digital Experiences.",
  description:
    "Mercy Joy Digital helps businesses establish, improve and grow their online presence through website development, SEO, Google Business Profile optimization, AI integration, business automation and professional visual assets.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com").replace(/\/$/, ""),

  /**
   * LOGO ASSETS
   * Replace the files in /public/logos with the official transparent
   * logo exports (SVG or PNG with true transparency), keeping the same
   * file names — or update the paths below.
   * `isPlaceholder: true` shows a typographic stand-in wordmark.
   * Set it to false once the official files are in place.
   */
  logo: {
    isPlaceholder: true,
    main: "/logos/logo-horizontal.svg", // header, light backgrounds
    mainOnDark: "/logos/logo-horizontal-light.svg", // header over burgundy / footer
    compact: "/logos/logo-compact.svg", // mobile navigation
    monogram: "/logos/monogram.svg", // favicon source (also app/icon.svg)
    width: 220,
    height: 48,
  },

  /** CONTACT — leave empty until confirmed. */
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    /** International format, digits only, e.g. "447700900000". */
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
    whatsappMessage: "Hello Mercy Joy Digital, I'd like to discuss a project.",
  },

  social: [
    { label: "Instagram", href: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || "" },
    { label: "LinkedIn", href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "" },
    { label: "Facebook", href: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || "" },
    { label: "X", href: process.env.NEXT_PUBLIC_SOCIAL_X || "" },
  ],

  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "FAQ", href: "/faq" },
  ],

  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Use", href: "/terms-of-use" },
  ],

  /** Date shown on the legal pages. Update when the documents change. */
  legalLastUpdated: "[Insert date of final approval]",

  chatbot: {
    welcome:
      "Hello! Welcome to Mercy Joy Digital.\n\nHow can we help you build a better digital experience today?",
    suggestions: [
      "I need a website.",
      "I need SEO services.",
      "I need Google Business Profile optimization.",
      "I'm interested in AI automation.",
      "I need stock images or videos.",
      "I have a general enquiry.",
    ],
    privacyNotice:
      "Messages are processed to answer your question and are not stored after you close this chat. Please don't share sensitive personal information.",
    maxMessageLength: 800,
    maxHistory: 12,
  },
} as const;

export function whatsappLink(): string | null {
  const n = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  if (!n) return null;
  return `https://wa.me/${n}?text=${encodeURIComponent(siteConfig.contact.whatsappMessage)}`;
}

export function activeSocialLinks() {
  return siteConfig.social.filter((s) => s.href);
}

/* ──────────────────────────────────────────────────────────────
 *  TESTIMONIALS
 *  Add only genuine, authorised testimonials. Set `authorised`
 *  fields to control whether names / companies display.
 *  While the list is empty, the site shows clearly labelled
 *  placeholder slots — never fabricated reviews.
 * ────────────────────────────────────────────────────────────── */
export type Testimonial = {
  quote: string;
  clientName?: string; // only with permission
  company?: string; // only with permission
  role?: string;
  projectCategory: string;
  photo?: string; // approved photo path, e.g. /images/testimonials/name.jpg
};

export const testimonials: Testimonial[] = [
  // Example shape — uncomment and replace with a real, approved testimonial:
  // {
  //   quote: "…",
  //   clientName: "…",
  //   company: "…",
  //   projectCategory: "Website Design & Development",
  // },
];
