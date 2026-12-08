/**
 * PRICING PLANS (homepage + Services)
 * ─────────────────────────────────────────────────────────────
 * The pricing section stays HIDDEN until at least one price is filled in.
 * The plan names and inclusions below are a DRAFT for Mercy Joy to confirm
 * or edit — they are not shown publicly until prices are added.
 *
 * Prices are display strings per currency, e.g. "$199", "£159", "₦150,000".
 * Leave a currency "" to hide it from the currency switch.
 */

export const currencies = ["USD", "GBP", "NGN"] as const;
export type Currency = (typeof currencies)[number];

export type Plan = {
  name: string;
  tagline: string;
  prices: Record<Currency, string>;
  unit: string; // e.g. "one-off"
  features: string[];
  popular?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Basic",
    tagline: "A professional starter website.",
    prices: { USD: "", GBP: "", NGN: "" },
    unit: "one-off",
    features: ["Up to 5 pages", "Mobile-friendly design", "Contact form", "Basic on-page SEO", "Google Business Profile link-up"],
  },
  {
    name: "Standard",
    tagline: "For growing businesses that publish and sell.",
    prices: { USD: "", GBP: "", NGN: "" },
    unit: "one-off",
    features: ["Up to 10 pages", "Everything in Basic", "Blog or news section", "SEO set-up and Search Console", "Speed optimisation", "Training on editing your site"],
    popular: true,
  },
  {
    name: "Premium",
    tagline: "Ecommerce, integrations and automation.",
    prices: { USD: "", GBP: "", NGN: "" },
    unit: "one-off",
    features: ["Custom page count", "Everything in Standard", "Online store or booking", "CRM and form integrations", "AI chatbot or automation", "Priority support after launch"],
  },
];

export function availableCurrencies(): Currency[] {
  return currencies.filter((c) => plans.some((p) => p.prices[c]));
}

export function pricingReady() {
  return availableCurrencies().length > 0;
}
