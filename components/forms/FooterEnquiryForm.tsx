"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { formServiceOptions } from "@/lib/configuration/services";
import { normaliseEnquiry, validateEnquiry, type FieldErrors } from "@/lib/validation/enquiry";

/** Compact enquiry form for the footer. Posts to /api/contact, which emails the enquiry. */
export function FooterEnquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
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
      setMessage(Object.values(v)[0] || "Please check the form.");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, source: "footer form" }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !body.ok) throw new Error(body.error || "Something went wrong. Please try again.");
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex items-start gap-3 bg-white/70 p-6">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" />
        <div>
          <p className="font-serif text-xl text-burgundy">Thank you — your enquiry has been sent.</p>
          <p className="mt-1 text-sm text-charcoal/65">We&apos;ll be in touch by email.</p>
          <button type="button" onClick={() => setStatus("idle")} className="mt-3 text-sm font-semibold text-burgundy underline underline-offset-4">
            Send another
          </button>
        </div>
      </div>
    );
  }

  const input = "w-full border-0 border-b border-charcoal/20 bg-transparent px-0 py-2.5 text-sm text-charcoal placeholder:text-charcoal/45 focus:border-burgundy focus:outline-none focus:ring-0";

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Quick enquiry" className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
      <div>
        <label htmlFor="f-name" className="sr-only">Full name</label>
        <input id="f-name" name="fullName" autoComplete="name" placeholder="Full name *" maxLength={100} className={input} aria-invalid={!!errors.fullName} />
      </div>
      <div>
        <label htmlFor="f-email" className="sr-only">Email address</label>
        <input id="f-email" name="email" type="email" autoComplete="email" placeholder="Email address *" maxLength={160} className={input} aria-invalid={!!errors.email} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-service" className="sr-only">Service required</label>
        <select id="f-service" name="service" defaultValue="" className={`${input} cursor-pointer`} aria-invalid={!!errors.service}>
          <option value="" disabled>Service required *</option>
          {formServiceOptions.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-details" className="sr-only">How can we help?</label>
        <textarea id="f-details" name="details" rows={3} maxLength={3000} placeholder="How can we help? *" className={`${input} resize-none`} aria-invalid={!!errors.details} />
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label className="flex items-start gap-2.5 text-xs leading-relaxed text-charcoal/65 sm:col-span-2">
        <input type="checkbox" name="consent" className="mt-0.5 h-4 w-4 shrink-0 accent-burgundy" aria-invalid={!!errors.consent} />
        <span>
          I agree that Mercy Joy Digital may use these details to respond to my enquiry, as described in the{" "}
          <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-burgundy">Privacy Policy</Link>.
        </span>
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className="btn-primary !py-3 disabled:opacity-70">
          {status === "sending" ? (<><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>) : (<>Send Enquiry <ArrowUpRight className="h-4 w-4" /></>)}
        </button>
        {status === "error" && message && (
          <p role="alert" className="text-sm text-red-700">{message}</p>
        )}
      </div>
    </form>
  );
}
