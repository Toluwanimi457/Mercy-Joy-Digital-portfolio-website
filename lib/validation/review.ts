import { formServiceOptions } from "@/lib/configuration/services";

export type ReviewInput = {
  name: string;
  company: string;
  role: string;
  email: string; // never published — used only to confirm the review is genuine
  service: string;
  rating: number; // 1–5
  headline: string;
  review: string;
  publishConsent: boolean;
  privacyConsent: boolean;
  website?: string; // honeypot
};

export type ReviewErrors = Partial<Record<keyof ReviewInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(v: unknown, max: number) {
  return typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max) : "";
}

const truthy = (v: unknown) => v === true || v === "true" || v === "on";

export function normaliseReview(raw: Record<string, unknown>): ReviewInput {
  const rating = Number(raw.rating);
  return {
    name: clean(raw.name, 100),
    company: clean(raw.company, 120),
    role: clean(raw.role, 100),
    email: clean(raw.email, 160).toLowerCase(),
    service: clean(raw.service, 80),
    rating: Number.isInteger(rating) ? rating : 0,
    headline: clean(raw.headline, 120),
    review: clean(raw.review, 2000),
    publishConsent: truthy(raw.publishConsent),
    privacyConsent: truthy(raw.privacyConsent),
    website: clean(raw.website, 200),
  };
}

export function validateReview(d: ReviewInput): ReviewErrors {
  const e: ReviewErrors = {};
  if (d.name.length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(d.email)) e.email = "Please enter a valid email address.";
  if (!(formServiceOptions as readonly string[]).includes(d.service)) e.service = "Please choose the service you received.";
  if (d.rating < 1 || d.rating > 5) e.rating = "Please choose a rating from 1 to 5 stars.";
  if (d.review.length < 20) e.review = "Please write at least a couple of sentences (20+ characters).";
  if (!d.publishConsent) e.publishConsent = "Please confirm we may publish your review.";
  if (!d.privacyConsent) e.privacyConsent = "Please confirm you agree to the Privacy Policy.";
  return e;
}
