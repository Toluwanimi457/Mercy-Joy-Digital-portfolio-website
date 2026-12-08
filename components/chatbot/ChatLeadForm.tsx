"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { formServiceOptions } from "@/lib/configuration/services";

/** Compact, consent-based enquiry form shown inside the chat panel. Posts to /api/contact. */
export function ChatLeadForm({ onDone, onCancel }: { onDone: (msg: string) => void; onCancel: () => void }) {
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      fullName: fd.get("fullName"),
      email: fd.get("email"),
      service: fd.get("service"),
      details: fd.get("details") || "Submitted via website chat.",
      consent: fd.get("consent") === "on",
      website: fd.get("website"),
      source: "chatbot",
      businessName: "",
      phone: "",
      budget: "",
    };
    if (!payload.consent) {
      setError("Please confirm you agree to the Privacy Policy.");
      setStatus("error");
      return;
    }
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; errors?: Record<string, string> };
      if (!res.ok || !data.ok) {
        const first = data.errors ? Object.values(data.errors)[0] : undefined;
        throw new Error(first || data.error || "Something went wrong.");
      }
      onDone("Thank you — your details have been sent. The Mercy Joy Digital team will be in touch by email.");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-2.5 rounded-xl border border-burgundy/15 bg-white p-4 text-sm" noValidate>
      <p className="font-serif text-lg text-burgundy">Leave your details</p>
      <input name="fullName" required placeholder="Full name" autoComplete="name" aria-label="Full name" className="w-full rounded-md border border-charcoal/15 px-3 py-2" />
      <input name="email" type="email" required placeholder="Email address" autoComplete="email" aria-label="Email address" className="w-full rounded-md border border-charcoal/15 px-3 py-2" />
      <select name="service" required defaultValue="" aria-label="Service required" className="w-full rounded-md border border-charcoal/15 bg-white px-3 py-2">
        <option value="" disabled>
          Service required
        </option>
        {formServiceOptions.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <textarea name="details" rows={2} maxLength={1000} placeholder="Anything we should know? (optional)" aria-label="Project details" className="w-full resize-none rounded-md border border-charcoal/15 px-3 py-2" />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label className="flex items-start gap-2 text-xs text-charcoal/70">
        <input type="checkbox" name="consent" className="mt-0.5 accent-burgundy" />
        <span>
          I agree that Mercy Joy Digital may use these details to respond to my enquiry, as described in the{" "}
          <Link href="/privacy-policy" className="underline">
            Privacy Policy
          </Link>
          .
        </span>
      </label>
      {status === "error" && <p className="text-xs text-red-700" role="alert">{error}</p>}
      <div className="flex gap-2 pt-1">
        <button type="submit" disabled={status === "sending"} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-burgundy px-4 py-2 font-semibold text-ivory disabled:opacity-60">
          {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" />} Send
        </button>
        <button type="button" onClick={onCancel} className="rounded-full px-4 py-2 text-charcoal/60 hover:text-charcoal">
          Cancel
        </button>
      </div>
    </form>
  );
}
