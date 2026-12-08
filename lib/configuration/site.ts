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
  /** Founder portrait, e.g. "/images/mercy-joy.jpg". Leave "" until a real photo is supplied. */
  founderPhoto: "",
  /** Currency shown next to starting prices. */
  currency: "USD",
  tagline: "Building Better Digital Experiences.",
  description:
    "Mercy Joy Digital helps businesses establish, improve and grow their online presence through website development, SEO, Google Business Profile optimization, AI integration, business automation and professional visual assets.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com").replace(/\/$/, ""),

  /**
   * LOGO ASSETS — official Mercy Joy Digital logo (transparent PNG).
   * - header:   logo without the tagline line, for the navigation bar
   * - full:     complete logo with tagline, for the footer
   * - monogram: MJ mark only, for small screens (favicon is app/icon.png)
   * These files are the dark-theme version of the official logo (burgundy
   * lettering rendered in white; rose-gold J, gold swoosh and star unchanged).
   * The original colour versions are kept as logo-*-on-light.png.
   * Never place a box behind the logo.
   */
  logo: {
    header: { src: "/logos/logo-header.png", width: 1100, height: 340 },
    full: { src: "/logos/logo-full.png", width: 1400, height: 433 },
    monogram: { src: "/logos/logo-monogram.png", width: 520, height: 435 },
  },

  /**
   * CONTACT — leave anything empty until confirmed; empty items are hidden.
   * Phone numbers: international format with +, e.g. "+234 706 000 0000".
   */
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    /** Main WhatsApp number used by the floating button: digits only, e.g. "2347060000000". */
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
    whatsappMessage: "Hello Mercy Joy Digital, I'd like to discuss a project.",
    /** Numbers listed on the Contact page. `call` adds a tel: link, `whatsapp` a WhatsApp link. */
    phones: [
      // { label: "Nigeria", number: "+234 ...", call: true, whatsapp: true },
      // { label: "UK", number: "+44 ...", call: false, whatsapp: true },
    ] as { label: string; number: string; call: boolean; whatsapp: boolean }[],
    /** Optional external enquiry form (e.g. Google Forms). */
    googleFormUrl: process.env.NEXT_PUBLIC_GOOGLE_FORM_URL || "",
    /** Optional booking link (Calendly, Google Calendar booking page, etc.). */
    bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "",
    /** Typical reply time, e.g. "within 24 hours". Leave "" if you'd rather not commit to one. */
    responseTime: "",
  },

  /** Freelance marketplaces — shown as "Hire Mercy Joy on …". Empty links are hidden. */
  freelance: [
    { label: "Fiverr", href: process.env.NEXT_PUBLIC_SOCIAL_FIVERR || "" },
    { label: "Upwork", href: process.env.NEXT_PUBLIC_SOCIAL_UPWORK || "" },
    { label: "Contra", href: process.env.NEXT_PUBLIC_SOCIAL_CONTRA || "" },
    { label: "Legiit", href: process.env.NEXT_PUBLIC_SOCIAL_LEGIIT || "" },
    { label: "Kwork", href: process.env.NEXT_PUBLIC_SOCIAL_KWORK || "" },
    { label: "Twine", href: process.env.NEXT_PUBLIC_SOCIAL_TWINE || "" },
  ],

  /** Social profiles — shown as "Connect on …". Empty links are hidden. */
  social: [
    { label: "LinkedIn", href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "" },
    { label: "Instagram", href: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || "" },
    { label: "Facebook", href: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || "" },
    { label: "X", href: process.env.NEXT_PUBLIC_SOCIAL_X || "" },
    { label: "TikTok", href: process.env.NEXT_PUBLIC_SOCIAL_TIKTOK || "" },
    { label: "YouTube", href: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE || "" },
    { label: "GitHub", href: process.env.NEXT_PUBLIC_SOCIAL_GITHUB || "" },
  ],

  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ],

  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Use", href: "/terms-of-use" },
  ],

  /** Date shown on the legal pages. Update when the documents change. */
  legalLastUpdated: "[Insert date of final approval]",

  /** Short founder intro video (YouTube/Vimeo/MP4 link). "" hides the button. */
  founderVideoUrl: "",
  /** Optional label for the video length, e.g. "1:30". */
  founderVideoLength: "",

  /**
   * PROMO BANNER (homepage). Set enabled: true and fill in real offer text.
   * Never advertise an offer you aren't honouring.
   */
  promo: {
    enabled: false,
    text: "", // e.g. "New Year offer: 30% off website design until 31 January."
    cta: "", // e.g. "Claim my discount"
    href: "/contact?service=website-design-development",
  },

  /** Links shown under the testimonials. Google reviews only shows when set. */
  reviews: {
    allReviewsHref: "/testimonials",
    googleReviewsUrl: process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_URL || "",
  },

  /**
   * AREAS SERVED (homepage). Remove the section by setting `show: false`.
   * `flag` is an ISO country code for flagcdn.com; leave "" for regions.
   */
  areasServed: {
    show: true,
    items: [
      { name: "United States", flag: "us" },
      { name: "United Kingdom", flag: "gb" },
      { name: "Canada", flag: "ca" },
      { name: "Australia", flag: "au" },
      { name: "Nigeria", flag: "ng" },
      { name: "Europe", flag: "eu" },
      { name: "Middle East", flag: "" },
      { name: "Worldwide", flag: "" },
    ],
  },

  chatbot: {
    welcome:
      "Hello! Welcome to Mercy Joy Digital.\n\nHow can we help you build a better digital experience today?",
    suggestions: [
      "I need a website.",
      "I need SEO services.",
      "I need Google Business Profile optimization.",
      "I'm interested in AI automation.",
      "I need stock images or videos.",
      "I need a website redesign.",
      "Show me your portfolio.",
      "I'd like to speak with a person.",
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

export function activeFreelanceLinks() {
  return siteConfig.freelance.filter((s) => s.href);
}

/** WhatsApp link for any phone number in international format. */
export function whatsappFor(number: string) {
  const n = number.replace(/\D/g, "");
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(siteConfig.contact.whatsappMessage)}` : null;
}

/* ──────────────────────────────────────────────────────────────
 *  TESTIMONIALS
 *  `testimonials` — GENUINE client testimonials only, published with
 *  the client's permission. Add `clientName` / `company` / `photo`
 *  only when the client has agreed to be named.
 *
 *  `exampleTestimonials` — example copy (from the supplied testimonial
 *  document, where every entry is marked "Sample profile / Illustrative").
 *  Shown ONLY while `testimonials` is empty, always labelled as examples,
 *  and never with names, companies, photos or ratings.
 * ────────────────────────────────────────────────────────────── */
export type Testimonial = {
  heading?: string; // short headline above the quote
  quote: string;
  clientName?: string; // only with permission
  company?: string; // only with permission
  role?: string;
  projectCategory: string;
  photo?: string; // approved photo path, e.g. /images/testimonials/name.jpg
  rating?: number; // 1–5, from the client's own review
};

export const testimonials: Testimonial[] = [
  // Add real, approved testimonials here — e.g. reviews received through the
  // "Leave a review" form on /testimonials (they arrive by email for approval).
  // Example shape:
  // {
  //   heading: "Clean, modern and easy to navigate.",
  //   quote: "…",
  //   clientName: "…",          // only with permission
  //   company: "…",             // only with permission
  //   role: "…",
  //   projectCategory: "Website Design & Development",
  // },
];

export const exampleTestimonials: Testimonial[] = [
  {
    heading: "Professional, thoughtful and attentive to detail.",
    quote:
      "I appreciated the focus on understanding what my business needed rather than simply offering a generic solution. The overall experience felt professional, organized and well considered.",
    projectCategory: "Overall Experience",
  },
  {
    heading: "Clean, modern and easy to navigate.",
    quote:
      "The website design was impressive. Everything felt well organized, visually appealing and thoughtfully arranged to give my business a more professional online presence.",
    projectCategory: "Website Design & Development",
  },
  {
    heading: "A clear and structured optimization approach.",
    quote:
      "I appreciated how the SEO process was explained and organized. The attention to website performance, content and search visibility made the service particularly valuable.",
    projectCategory: "Search Engine Optimization",
  },
  {
    heading: "A more professional business presence online.",
    quote:
      "The support with my Google Business Profile made it easier to organize my business information and present my services professionally. Everything was handled with attention to detail.",
    projectCategory: "Google Business Profile",
  },
  {
    heading: "Smarter systems. Less repetitive work.",
    quote:
      "I wanted a better way to manage customer enquiries and everyday business tasks. The automation approach showed me how technology could make my processes more organized and efficient.",
    projectCategory: "AI Integration & Automation",
  },
  {
    heading: "The right visuals make a difference.",
    quote:
      "Finding suitable visuals for my business was much easier with the support provided. The suggested images and videos aligned with the professional look I wanted for my brand.",
    projectCategory: "Stock Images & Video",
  },
  {
    heading: "A website that communicates with confidence.",
    quote:
      "What stood out was the attention given to the overall presentation. The design felt professional, the content was easy to follow and the website reflected the direction I wanted for my business.",
    projectCategory: "Website Design & Brand Presentation",
  },
  {
    heading: "A thoughtful approach to online visibility.",
    quote:
      "I appreciated the structured approach to identifying website improvements and optimization opportunities. Everything was communicated clearly, making the process easier to understand.",
    projectCategory: "SEO & Digital Visibility",
  },
  {
    heading: "Technology that makes business easier.",
    quote:
      "The automation solutions introduced a more organized way to approach everyday tasks. I particularly liked the focus on connecting different systems and reducing unnecessary manual work.",
    projectCategory: "Business Automation",
  },
  {
    heading: "One partner. Multiple digital solutions.",
    quote:
      "Having access to different digital services through one provider makes the process much more convenient. I appreciated the combination of creativity, technical understanding and attention to business needs.",
    projectCategory: "Multiple Digital Services",
  },
];

/** What the site shows: genuine testimonials if any exist, otherwise labelled examples. */
export function displayedTestimonials(): { items: Testimonial[]; areExamples: boolean } {
  return testimonials.length > 0
    ? { items: testimonials, areExamples: false }
    : { items: exampleTestimonials, areExamples: true };
}
