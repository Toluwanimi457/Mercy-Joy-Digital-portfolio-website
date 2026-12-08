import { formServiceOptions } from "@/lib/configuration/services";

export type EnquiryInput = {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  details: string;
  consent: boolean;
  source?: string;
  /** honeypot — must stay empty */
  website?: string;
};

export type FieldErrors = Partial<Record<keyof EnquiryInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s-]{6,24}$/;

export const LIMITS = {
  fullName: 100,
  businessName: 120,
  email: 160,
  phone: 24,
  budget: 60,
  details: 3000,
};

function clean(v: unknown, max: number): string {
  return typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max) : "";
}

export function normaliseEnquiry(raw: Record<string, unknown>): EnquiryInput {
  return {
    fullName: clean(raw.fullName, LIMITS.fullName),
    businessName: clean(raw.businessName, LIMITS.businessName),
    email: clean(raw.email, LIMITS.email).toLowerCase(),
    phone: clean(raw.phone, LIMITS.phone),
    service: clean(raw.service, 80),
    budget: clean(raw.budget, LIMITS.budget),
    details: clean(raw.details, LIMITS.details),
    consent: raw.consent === true || raw.consent === "true" || raw.consent === "on",
    source: clean(raw.source, 60),
    website: clean(raw.website, 200),
  };
}

export function validateEnquiry(d: EnquiryInput, opts: { requireDetails?: boolean } = {}): FieldErrors {
  const e: FieldErrors = {};
  if (d.fullName.length < 2) e.fullName = "Please enter your full name.";
  if (!EMAIL_RE.test(d.email)) e.email = "Please enter a valid email address.";
  if (d.phone && !PHONE_RE.test(d.phone)) e.phone = "Please enter a valid phone or WhatsApp number.";
  if (!(formServiceOptions as readonly string[]).includes(d.service)) e.service = "Please choose a service.";
  if ((opts.requireDetails ?? true) && d.details.length < 10)
    e.details = "Please tell us a little about your project (at least 10 characters).";
  if (!d.consent) e.consent = "Please confirm you agree to the Privacy Policy.";
  return e;
}

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
