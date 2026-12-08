/**
 * Enquiry email delivery — server-side only.
 *
 * Providers, in order of preference:
 *  1. Resend        — if RESEND_API_KEY + CONTACT_FROM_EMAIL are set (branded sender, best deliverability)
 *  2. FormSubmit    — no account needed; forwards to CONTACT_TO_EMAIL.
 *                     The FIRST submission sends a one-time "Activate form"
 *                     email to that inbox; click it once and every later
 *                     enquiry is delivered.
 *
 * CONTACT_TO_EMAIL is required in both cases and is never sent to the browser.
 */
import "server-only";
import { siteConfig } from "@/lib/configuration/site";
import { escapeHtml, type EnquiryInput } from "@/lib/validation/enquiry";

export type DeliveryResult =
  | { ok: true; provider: "resend" | "formsubmit" }
  | { ok: false; reason: "not_configured" | "needs_activation" | "failed"; detail?: string };

function rows(d: EnquiryInput): [string, string][] {
  return [
    ["Full name", d.fullName],
    ["Business name", d.businessName || "—"],
    ["Email", d.email],
    ["Phone / WhatsApp", d.phone || "—"],
    ["Service required", d.service],
    ["Budget", d.budget || "—"],
    ["Sent from", d.source || "website form"],
    ["Privacy consent", d.consent ? "Yes" : "No"],
  ];
}

export async function deliverEnquiry(d: EnquiryInput): Promise<DeliveryResult> {
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  if (!to) return { ok: false, reason: "not_configured" };

  const subject = `New enquiry: ${d.service} — ${d.fullName}`;
  const r = rows(d);

  // 1) Resend
  const resendKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (resendKey && from) {
    const html = `<div style="font-family:Arial,sans-serif;color:#252126">
  <h2 style="color:#542B45">New enquiry — ${escapeHtml(siteConfig.name)}</h2>
  <table cellpadding="6" style="border-collapse:collapse">${r
    .map(([k, v]) => `<tr><td style="color:#6b6b6b">${k}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`)
    .join("")}</table>
  <h3 style="color:#542B45">Project details</h3>
  <p style="white-space:pre-wrap">${escapeHtml(d.details || "—")}</p></div>`;
    const text = `${r.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nProject details:\n${d.details || "—"}`;
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${resendKey}` },
      body: JSON.stringify({ from, to: to.split(",").map((s) => s.trim()), reply_to: d.email, subject, html, text }),
    });
    if (res.ok) return { ok: true, provider: "resend" };
    const detail = await res.text().catch(() => "");
    console.error("[contact] Resend error", res.status, detail);
    return { ok: false, reason: "failed", detail: `resend ${res.status}` };
  }

  // 2) FormSubmit (no account)
  const target = to.split(",")[0].trim();
  const payload: Record<string, string> = {
    _subject: subject,
    _template: "table",
    _captcha: "false",
    _replyto: d.email,
  };
  for (const [k, v] of r) payload[k] = v;
  payload["Project details"] = d.details || "—";

  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(target)}`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json",
      // FormSubmit expects submissions to come from a website.
      origin: siteConfig.url,
      referer: `${siteConfig.url}/contact`,
    },
    body: JSON.stringify(payload),
  });
  const body = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
  const success = body.success === true || body.success === "true";
  if (res.ok && success) return { ok: true, provider: "formsubmit" };

  const msg = body.message || `HTTP ${res.status}`;
  console.error("[contact] FormSubmit response:", msg);
  if (/activat|confirm/i.test(msg)) return { ok: false, reason: "needs_activation", detail: msg };
  return { ok: false, reason: "failed", detail: msg };
}
