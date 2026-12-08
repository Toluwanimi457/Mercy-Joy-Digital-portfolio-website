/**
 * Enquiry email delivery — server-side only, via Resend (https://resend.com).
 *
 * Required env vars (never sent to the browser):
 *  - CONTACT_TO_EMAIL    inbox that receives enquiries
 *  - RESEND_API_KEY      Resend API key
 *  - CONTACT_FROM_EMAIL  sender. Before a domain is verified in Resend, use
 *                        "Mercy Joy Digital <onboarding@resend.dev>" — Resend then
 *                        delivers only to the email address of the Resend account
 *                        owner, so CONTACT_TO_EMAIL must be that address.
 */
import "server-only";
import { siteConfig } from "@/lib/configuration/site";
import { escapeHtml, type EnquiryInput } from "@/lib/validation/enquiry";

export type DeliveryResult =
  | { ok: true; provider: "resend" }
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

  // Resend is required for delivery.
  return { ok: false, reason: "not_configured" };
}
