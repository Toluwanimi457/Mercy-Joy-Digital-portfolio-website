import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/configuration/site";
import { escapeHtml, normaliseEnquiry, validateEnquiry } from "@/lib/validation/enquiry";
import { clientKey, rateLimit } from "@/lib/validation/rate-limit";

export const runtime = "nodejs";

/**
 * Enquiry endpoint.
 * Delivers submissions by email via Resend's REST API.
 * Required env: RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL.
 * If they are missing, the endpoint returns 503 with an honest message —
 * it never pretends a submission was delivered.
 */
export async function POST(req: Request) {
  const limit = rateLimit(`contact:${clientKey(req)}`, 5, 10 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please try again in a few minutes." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  let raw: Record<string, unknown>;
  try {
    raw = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const data = normaliseEnquiry(raw);

  // Honeypot: bots fill hidden fields. Accept silently, send nothing.
  if (data.website) return NextResponse.json({ ok: true });

  const errors = validateEnquiry(data, { requireDetails: data.source !== "chatbot" });
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, error: "Please check the highlighted fields.", errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("[contact] Email delivery is not configured (RESEND_API_KEY / CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL).");
    return NextResponse.json(
      {
        ok: false,
        error:
          "Our enquiry form isn't connected yet, so your message could not be sent. Please try again later or use another contact option.",
      },
      { status: 503 },
    );
  }

  const rows: [string, string][] = [
    ["Full name", data.fullName],
    ["Business name", data.businessName || "—"],
    ["Email", data.email],
    ["Phone / WhatsApp", data.phone || "—"],
    ["Service required", data.service],
    ["Budget", data.budget || "—"],
    ["Source", data.source || "website form"],
    ["Privacy consent", data.consent ? "Yes" : "No"],
  ];

  const html = `<div style="font-family:Arial,sans-serif;color:#252126">
  <h2 style="color:#542B45">New enquiry — ${escapeHtml(siteConfig.name)}</h2>
  <table cellpadding="6" style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="color:#6b6b6b">${k}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`)
    .join("")}</table>
  <h3 style="color:#542B45">Project details</h3>
  <p style="white-space:pre-wrap">${escapeHtml(data.details || "—")}</p></div>`;

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nProject details:\n${data.details || "—"}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()),
        reply_to: data.email,
        subject: `New enquiry: ${data.service} — ${data.fullName}`,
        html,
        text,
      }),
    });
    if (!res.ok) {
      console.error("[contact] Resend error", res.status, await res.text().catch(() => ""));
      throw new Error("delivery failed");
    }
  } catch {
    return NextResponse.json(
      { ok: false, error: "Something went wrong sending your enquiry. Please try again shortly." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
