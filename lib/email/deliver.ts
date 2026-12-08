/**
 * Email delivery — server-side only, via Resend (https://resend.com).
 *
 * Required env vars (never sent to the browser):
 *  - CONTACT_TO_EMAIL    inbox that receives enquiries and review submissions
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

/** Sends a simple table-style email to CONTACT_TO_EMAIL. */
export async function sendEmail({
  subject,
  heading,
  rows,
  bodyTitle,
  body,
  replyTo,
}: {
  subject: string;
  heading: string;
  rows: [string, string][];
  bodyTitle: string;
  body: string;
  replyTo?: string;
}): Promise<DeliveryResult> {
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const resendKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!to || !resendKey || !from) return { ok: false, reason: "not_configured" };

  const html = `<div style="font-family:Arial,sans-serif;color:#1a1d29">
  <h2 style="color:#3d5afe">${escapeHtml(heading)} — ${escapeHtml(siteConfig.name)}</h2>
  <table cellpadding="6" style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="color:#6b6b6b">${escapeHtml(k)}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`)
    .join("")}</table>
  <h3 style="color:#3d5afe">${escapeHtml(bodyTitle)}</h3>
  <p style="white-space:pre-wrap">${escapeHtml(body || "—")}</p></div>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${bodyTitle}:\n${body || "—"}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${resendKey}` },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      ...(replyTo ? { reply_to: replyTo } : {}),
      subject,
      html,
      text,
    }),
  });
  if (res.ok) return { ok: true, provider: "resend" };
  const detail = await res.text().catch(() => "");
  console.error("[email] Resend error", res.status, detail);
  return { ok: false, reason: "failed", detail: `resend ${res.status}` };
}

export async function deliverEnquiry(d: EnquiryInput): Promise<DeliveryResult> {
  return sendEmail({
    subject: `New enquiry: ${d.service} — ${d.fullName}`,
    heading: "New enquiry",
    rows: [
      ["Full name", d.fullName],
      ["Business name", d.businessName || "—"],
      ["Email", d.email],
      ["Phone / WhatsApp", d.phone || "—"],
      ["Service required", d.service],
      ["Budget", d.budget || "—"],
      ["Sent from", d.source || "website form"],
      ["Privacy consent", d.consent ? "Yes" : "No"],
    ],
    bodyTitle: "Project details",
    body: d.details,
    replyTo: d.email,
  });
}
