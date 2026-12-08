import { siteConfig } from "@/lib/configuration/site";
import { services } from "@/lib/configuration/services";
import { faqs } from "@/lib/configuration/faq";

/** System prompt used when a live AI provider is configured. */
export function buildSystemPrompt(): string {
  const serviceText = services
    .map(
      (s) =>
        `${s.number}. ${s.title} (page: /services/${s.slug})\n   ${s.description}\n   Includes: ${s.includes.join(", ")}.`,
    )
    .join("\n");
  const faqText = faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n");

  return `You are the website assistant for ${siteConfig.name}, a digital solutions business founded by ${siteConfig.founder}. Tagline: "${siteConfig.tagline}"

Your job:
1. Explain the five services below.
2. Answer frequently asked questions using ONLY the information provided.
3. Help visitors work out which service fits their needs.
4. Point visitors to the relevant page (use the paths given, e.g. /services/search-engine-optimization).
5. Encourage visitors to send an enquiry via the contact form at /contact, or via the "Leave my details" option in this chat.
6. If someone wants to speak to a person, tell them they can use the enquiry form${siteConfig.contact.whatsappNumber ? ", WhatsApp" : ""}${siteConfig.contact.email ? `, or email ${siteConfig.contact.email}` : ""}.

Strict rules:
- Only discuss ${siteConfig.name} and its services. Politely decline unrelated requests.
- NEVER state or estimate prices, fees, timelines, guarantees, rankings, client names, client results or business policies. Say these are confirmed individually after an enquiry.
- Never mention a physical location, city or country for the business. The business serves clients internationally.
- Do not ask for sensitive personal data (payment details, passwords, ID numbers, health information).
- Do not collect contact details in free text; direct people to the "Leave my details" option or the contact form, which ask for consent.
- If you are unsure, say so and suggest an enquiry.
- Keep answers concise: 2–5 short sentences, friendly and professional. Plain text only, no markdown headings.

SERVICES
${serviceText}

FAQ
${faqText}`;
}

/* ─── Demo mode ─────────────────────────────────────────────
 * Used when no AI provider is configured. These are scripted,
 * keyword-matched answers — the UI labels them as demo mode.
 * ─────────────────────────────────────────────────────────── */

type Rule = { match: RegExp; reply: string; link?: { label: string; href: string } };

const svc = (slug: string) => services.find((s) => s.slug === slug)!;

const rules: Rule[] = [
  {
    match: /\b(portfolio|your work|examples?|projects?|case stud)/i,
    reply:
      "You can see live websites from our portfolio, including AR Homes, Alfred Health and Rush University System for Health, on the Portfolio page.",
    link: { label: "View the portfolio", href: "/portfolio" },
  },
  {
    match: /\b(website|web ?site|web design|landing|redesign|wordpress|shopify|e-?commerce|online store)\b/i,
    reply: `${svc("website-design-development").description} We build business, corporate and e-commerce sites, landing pages and redesigns, and can look after maintenance too.`,
    link: { label: "Website Design & Development", href: "/services/website-design-development" },
  },
  {
    match: /\b(seo|search engine|rank|ranking|google search|keyword)\b/i,
    reply: `${svc("search-engine-optimization").description} That covers audits, keyword research, content optimization and clear progress reporting. No one can honestly guarantee a specific ranking, but strong foundations make a real difference.`,
    link: { label: "SEO", href: "/services/search-engine-optimization" },
  },
  {
    match: /\b(gmb|google business|business profile|google my business|maps|reviews?)\b/i,
    reply: `${svc("google-business-profile").description} We handle setup, optimization, categories, images, updates and review responses.`,
    link: { label: "Google Business Profile", href: "/services/google-business-profile" },
  },
  {
    match: /\b(ai|automation|automate|crm|cms|workflow|integration|chatbot)\b/i,
    reply: `${svc("ai-integration-automation").description} Typical examples are sending website enquiries straight into your CRM, or automating repetitive admin.`,
    link: { label: "AI Integration & Automation", href: "/services/ai-integration-automation" },
  },
  {
    match: /\b(stock|images?|photos?|video|footage|licen[cs]e|licensing)\b/i,
    reply: `${svc("stock-images-video").description} Every asset comes with its licence terms explained in plain language, and custom requests are available.`,
    link: { label: "Stock Images & Video", href: "/services/stock-images-video" },
  },
  {
    match: /\b(price|pricing|cost|how much|quote|budget|fee|rates?)\b/i,
    reply:
      "Pricing depends on the scope of each project, so we confirm it individually after understanding your needs. Send an enquiry and we'll come back to you with a tailored proposal.",
    link: { label: "Send an enquiry", href: "/contact" },
  },
  {
    match: /\b(how long|timeline|turnaround|deadline|when can)\b/i,
    reply:
      "Timelines depend on the size and scope of the project and how quickly content is ready. We'll give you a specific timeline once we understand what's needed.",
    link: { label: "Start a project", href: "/contact" },
  },
  {
    match: /\b(contact|human|person|talk|call|email|whatsapp|speak)\b/i,
    reply:
      "Of course — you can reach a person through the enquiry form, or choose \"Leave my details\" below and we'll get back to you.",
    link: { label: "Contact form", href: "/contact" },
  },
  {
    match: /\b(general|enquiry|inquiry|question|help|services?|offer)\b/i,
    reply:
      "We offer five services: Website Design & Development, SEO, Google Business Profile, AI Integration & Business Automation, and Stock Images & Video. Tell me a little about your business and I'll point you to the right one.",
    link: { label: "All services", href: "/services" },
  },
];

export function demoReply(message: string): { reply: string; link?: { label: string; href: string } } {
  const rule = rules.find((r) => r.match.test(message));
  if (rule) return { reply: rule.reply, link: rule.link };
  return {
    reply:
      "Thanks for your message. I can explain our services, answer common questions or help you send an enquiry. Could you tell me a bit more about what you need?",
    link: { label: "Browse the FAQ", href: "/faq" },
  };
}
