import { NextResponse } from "next/server";
import { normaliseEnquiry, validateEnquiry } from "@/lib/validation/enquiry";
import { deliverEnquiry } from "@/lib/email/deliver";
import { clientKey, rateLimit } from "@/lib/validation/rate-limit";

export const runtime = "nodejs";

/**
 * Enquiry endpoint.
 * Validates the enquiry, then emails it to CONTACT_TO_EMAIL (see lib/email/deliver.ts).
 * If delivery isn't possible, it returns an honest error — it never pretends
 * a submission was delivered.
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

  let result;
  try {
    result = await deliverEnquiry(data);
  } catch (err) {
    console.error("[contact] delivery error:", err instanceof Error ? err.message : err);
    result = { ok: false as const, reason: "failed" as const };
  }

  if (result.ok) return NextResponse.json({ ok: true });

  if (result.reason === "not_configured") {
    console.error("[contact] CONTACT_TO_EMAIL is not set.");
  }
  return NextResponse.json(
    {
      ok: false,
      error:
        result.reason === "failed"
          ? "Something went wrong sending your enquiry. Please try again shortly."
          : "Our enquiry form isn't connected yet, so your message could not be sent. Please try again later.",
    },
    { status: result.reason === "failed" ? 502 : 503 },
  );
}
