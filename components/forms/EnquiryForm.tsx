"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { formServiceOptions, services } from "@/lib/configuration/services";
import { LIMITS, normaliseEnquiry, validateEnquiry, type FieldErrors } from "@/lib/validation/enquiry";

type Status = "idle" | "sending" | "success" | "error";

export function EnquiryForm() {
  const params = useSearchParams();
  const preset =
    params.get("service") === "multiple" ? "Multiple Services" : (services.find((s) => s.slug === params.get("service"))?.formValue ?? "");
  const platform = params.get("platform");
  const collection = params.get("collection");
  const asset = params.get("asset");
  const prefill = platform
    ? `I'm interested in a ${platform} project. `
    : asset
      ? `I'd like to request this asset: ${asset}. `
      : collection
        ? `I'd like images or videos from the ${collection} collection. `
        : "";
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const raw = Object.fromEntries(fd.entries()) as Record<string, unknown>;
    raw.consent = fd.get("consent") === "on";
    const data = normaliseEnquiry(raw);
    const v = validateEnquiry(data);
    setErrors(v);
    if (Object.keys(v).length) {
      setStatus("error");
      setMessage("Please check the highlighted fields.");
      const first = Object.keys(v)[0];
      const el = form.elements.namedItem(first);
      if (el instanceof HTMLElement) el.focus();
      else document.getElementById(first)?.focus();
      return;
    }

    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, source: "contact form" }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: FieldErrors };
      if (!res.ok || !body.ok) {
        if (body.errors) setErrors(body.errors);
        throw new Error(body.error || "Something went wrong. Please try again.");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-5 bg-ivory p-10 md:p-12">
        <CheckCircle2 className="h-10 w-10 text-burgundy" />
        <h3 className="font-serif text-3xl text-burgundy">Thank you — your enquiry has been sent.</h3>
        <p className="text-charcoal/70">
          We&apos;ve received your message and will be in touch by email. Submitting an enquiry doesn&apos;t commit you
          to anything.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-outline !py-3">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-x-8 gap-y-8 bg-ivory p-7 md:grid-cols-2 md:p-12">
      <Field label="Full name" name="fullName" required error={errors.fullName}>
        <input id="fullName" name="fullName" autoComplete="name" maxLength={LIMITS.fullName} className="field" aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? "fullName-error" : undefined} />
      </Field>
      <Field label="Business name" name="businessName" error={errors.businessName}>
        <input id="businessName" name="businessName" autoComplete="organization" maxLength={LIMITS.businessName} className="field" />
      </Field>
      <Field label="Email address" name="email" required error={errors.email}>
        <input id="email" name="email" type="email" autoComplete="email" maxLength={LIMITS.email} className="field" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
      </Field>
      <Field label="Phone or WhatsApp number" name="phone" error={errors.phone}>
        <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={LIMITS.phone} placeholder="Include country code" className="field" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} />
      </Field>
      <fieldset className="md:col-span-2" aria-describedby={errors.service ? "service-error" : undefined}>
        <legend className="text-sm font-medium text-charcoal">
          What do you need? <span className="text-burgundy">*</span>
        </legend>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {formServiceOptions.map((o, i) => (
            <label key={o} className="cursor-pointer">
              <input
                type="radio"
                name="service"
                value={o}
                defaultChecked={o === preset}
                id={i === 0 ? "service" : undefined}
                className="peer sr-only"
              />
              <span className="inline-block rounded-full border border-charcoal/20 bg-base px-4 py-2.5 text-sm text-charcoal/80 transition-colors duration-300 hover:border-burgundy peer-checked:border-burgundy peer-checked:bg-burgundy peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-burgundy peer-focus-visible:ring-offset-2">
                {o}
              </span>
            </label>
          ))}
        </div>
        {errors.service && (
          <p id="service-error" className="mt-2 text-sm text-red-700">
            {errors.service}
          </p>
        )}
      </fieldset>
      <Field label="Project budget (optional)" name="budget" error={errors.budget}>
        <input id="budget" name="budget" maxLength={LIMITS.budget} placeholder="An approximate range is fine" className="field" />
      </Field>
      <div className="md:col-span-2">
        <Field label="Project details" name="details" required error={errors.details}>
          <textarea id="details" name="details" rows={5} defaultValue={prefill} maxLength={LIMITS.details} placeholder="Tell us about your business, your goals and what you'd like to achieve." className="field resize-y" aria-invalid={!!errors.details} aria-describedby={errors.details ? "details-error" : undefined} />
        </Field>
      </div>

      {/* Honeypot — hidden from people, attractive to bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="md:col-span-2">
        <label className="flex items-start gap-3 text-sm text-charcoal/75">
          <input id="consent" name="consent" type="checkbox" className="mt-1 h-4 w-4 accent-burgundy" aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "consent-error" : undefined} />
          <span>
            I agree that Mercy Joy Digital may use the information I&apos;ve provided to respond to my enquiry, as
            described in the{" "}
            <Link href="/privacy-policy" className="text-burgundy underline underline-offset-4">
              Privacy Policy
            </Link>
            . <span className="text-burgundy">*</span>
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" className="mt-2 text-sm text-red-700">
            {errors.consent}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:items-center md:justify-between">
        <p className="text-xs text-charcoal/50">Submitting an enquiry does not create a service contract.</p>
        <button type="submit" disabled={status === "sending"} className="btn-primary disabled:cursor-wait disabled:opacity-70">
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Sending…
            </>
          ) : (
            "Send enquiry"
          )}
        </button>
      </div>

      {status === "error" && message && (
        <p role="alert" className="border-l-2 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-800 md:col-span-2">
          {message}
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  required,
  error,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium text-charcoal">
        {label} {required && <span className="text-burgundy">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
