"use client";

import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, Loader2, Star } from "lucide-react";
import { formServiceOptions } from "@/lib/configuration/services";
import { normaliseReview, validateReview, type ReviewErrors } from "@/lib/validation/review";

const ratingWords = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

/** Public review form. Submissions are emailed for approval; nothing is published automatically. */
export function ReviewForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errors, setErrors] = useState<ReviewErrors>({});
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const raw = Object.fromEntries(fd.entries()) as Record<string, unknown>;
    raw.rating = rating;
    raw.publishConsent = fd.get("publishConsent") === "on";
    raw.privacyConsent = fd.get("privacyConsent") === "on";
    const data = normaliseReview(raw);
    const v = validateReview(data);
    setErrors(v);
    if (Object.keys(v).length) {
      setStatus("error");
      setMessage("Please check the highlighted fields.");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: ReviewErrors };
      if (!res.ok || !body.ok) {
        if (body.errors) setErrors(body.errors);
        throw new Error(body.error || "Something went wrong. Please try again.");
      }
      setStatus("success");
      form.reset();
      setRating(0);
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-2xl border border-line bg-ivory p-10">
        <CheckCircle2 className="h-10 w-10 text-burgundy" aria-hidden="true" />
        <h3 className="font-serif text-3xl text-charcoal">Thank you for your review.</h3>
        <p className="text-charcoal/70">
          We&apos;ve received it and will publish it here once it&apos;s been checked. We may email you if we have a
          question.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-ghost !py-3">
          Write another review
        </button>
      </div>
    );
  }

  const shown = hover || rating;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-x-8 gap-y-7 rounded-2xl border border-line bg-ivory p-7 md:grid-cols-2 md:p-10">
      {/* Rating */}
      <fieldset className="md:col-span-2" aria-describedby={errors.rating ? "rating-error" : undefined}>
        <legend className="text-sm font-medium text-charcoal">
          Your rating <span className="text-burgundy">*</span>
        </legend>
        <div className="mt-3 flex items-center gap-4">
          <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((n) => (
              <label key={n} className="cursor-pointer" onMouseEnter={() => setHover(n)}>
                <input
                  type="radio"
                  name="rating"
                  value={n}
                  checked={rating === n}
                  onChange={() => setRating(n)}
                  className="peer sr-only"
                  aria-label={`${n} star${n > 1 ? "s" : ""}: ${ratingWords[n]}`}
                />
                <Star
                  className={`h-9 w-9 transition-all duration-200 peer-focus-visible:scale-110 ${
                    n <= shown ? "fill-[#ffc54d] text-[#ffc54d]" : "text-charcoal/25"
                  } ${n <= shown ? "scale-105" : ""}`}
                  aria-hidden="true"
                />
              </label>
            ))}
          </div>
          <span className="text-sm text-charcoal/65" aria-live="polite">
            {shown ? ratingWords[shown] : "Select 1 to 5 stars"}
          </span>
        </div>
        {errors.rating && (
          <p id="rating-error" className="mt-2 text-sm text-red-400">
            {errors.rating}
          </p>
        )}
      </fieldset>

      <Field label="Your name" name="name" required error={errors.name}>
        <input id="name" name="name" autoComplete="name" maxLength={100} className="field" aria-invalid={!!errors.name} />
      </Field>
      <Field label="Email address (not published)" name="email" required error={errors.email}>
        <input id="email" name="email" type="email" autoComplete="email" maxLength={160} className="field" aria-invalid={!!errors.email} />
      </Field>
      <Field label="Company (optional)" name="company">
        <input id="company" name="company" autoComplete="organization" maxLength={120} className="field" />
      </Field>
      <Field label="Your role (optional)" name="role">
        <input id="role" name="role" maxLength={100} placeholder="e.g. Founder" className="field" />
      </Field>
      <div className="md:col-span-2">
        <Field label="Service you received" name="service" required error={errors.service}>
          <select id="service" name="service" defaultValue="" className="field" aria-invalid={!!errors.service}>
            <option value="" disabled>
              Select a service
            </option>
            {formServiceOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <div className="md:col-span-2">
        <Field label="Headline (optional)" name="headline">
          <input id="headline" name="headline" maxLength={120} placeholder="Sum up your experience in a few words" className="field" />
        </Field>
      </div>
      <div className="md:col-span-2">
        <Field label="Your review" name="review" required error={errors.review}>
          <textarea
            id="review"
            name="review"
            rows={5}
            maxLength={2000}
            placeholder="What did we work on together, and how did it go?"
            className="field resize-y"
            aria-invalid={!!errors.review}
          />
        </Field>
      </div>

      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="space-y-3 md:col-span-2">
        <label className="flex items-start gap-3 text-sm text-charcoal/75">
          <input type="checkbox" name="publishConsent" className="mt-1 h-4 w-4 accent-burgundy" aria-invalid={!!errors.publishConsent} />
          <span>
            Mercy Joy Digital may publish my review with my name{" "}
            <span className="text-charcoal/55">(and company and role, if given)</span> on this website.{" "}
            <span className="text-burgundy">*</span>
          </span>
        </label>
        {errors.publishConsent && <p className="text-sm text-red-400">{errors.publishConsent}</p>}
        <label className="flex items-start gap-3 text-sm text-charcoal/75">
          <input type="checkbox" name="privacyConsent" className="mt-1 h-4 w-4 accent-burgundy" aria-invalid={!!errors.privacyConsent} />
          <span>
            I agree to the{" "}
            <Link href="/privacy-policy" className="text-burgundy underline underline-offset-4">
              Privacy Policy
            </Link>
            . <span className="text-burgundy">*</span>
          </span>
        </label>
        {errors.privacyConsent && <p className="text-sm text-red-400">{errors.privacyConsent}</p>}
      </div>

      <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:items-center md:justify-between">
        <p className="text-xs text-charcoal/55">Reviews are checked before they appear, so only genuine client reviews are published.</p>
        <button type="submit" disabled={status === "sending"} className="btn-primary disabled:cursor-wait disabled:opacity-70">
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            "Submit review"
          )}
        </button>
      </div>

      {status === "error" && message && (
        <p role="alert" className="rounded-md border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300 md:col-span-2">
          {message}
        </p>
      )}
    </form>
  );
}

function Field({ label, name, required, error, children }: { label: string; name: string; required?: boolean; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium text-charcoal">
        {label} {required && <span className="text-burgundy">*</span>}
      </label>
      {children}
      {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
    </div>
  );
}
