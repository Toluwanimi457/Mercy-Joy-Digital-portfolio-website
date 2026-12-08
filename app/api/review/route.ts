import { NextResponse } from "next/server";
import { normaliseReview, validateReview } from "@/lib/validation/review";
import { sendEmail } from "@/lib/email/deliver";
import { clientKey, rateLimit } from "@/lib/validation/rate-limit";

export const runtime = "nodejs";

/**
 * Review submissions. Reviews are NOT published automatically: each one is
 * emailed to the business for approval, then added to `testimonials` in
 * lib/configuration/site.ts. This keeps every published review genuine.
 */
export async function POST(req: Request) {
  const limit = rateLimit(`review:${clientKey(req)}`, 3, 30 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please try again later." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  let raw: Record<string, unknown>;
  try {
    raw = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const d = normaliseReview(raw);
  if (d.website) return NextResponse.json({ ok: true }); // honeypot

  const errors = validateReview(d);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, error: "Please check the highlighted fields.", errors }, { status: 422 });
  }

  let result;
  try {
    result = await sendEmail({
      subject: `New review for approval: ${"★".repeat(d.rating)} from ${d.name}`,
      heading: "New review awaiting approval",
      rows: [
        ["Name", d.name],
        ["Company", d.company || "—"],
        ["Role", d.role || "—"],
        ["Email (not published)", d.email],
        ["Service received", d.service],
        ["Rating", `${d.rating} / 5`],
        ["Headline", d.headline || "—"],
        ["Consent to publish", d.publishConsent ? "Yes" : "No"],
        ["Privacy consent", d.privacyConsent ? "Yes" : "No"],
      ],
      bodyTitle: "Review",
      body: `${d.review}\n\n— To publish: confirm this person was a client, then add it to \`testimonials\` in lib/configuration/site.ts.`,
      replyTo: d.email,
    });
  } catch (err) {
    console.error("[review] delivery error:", err instanceof Error ? err.message : err);
    result = { ok: false as const, reason: "failed" as const };
  }

  if (result.ok) return NextResponse.json({ ok: true });
  return NextResponse.json(
    {
      ok: false,
      error:
        result.reason === "failed"
          ? "Something went wrong sending your review. Please try again shortly."
          : "Reviews can't be received right now. Please try again later.",
    },
    { status: result.reason === "failed" ? 502 : 503 },
  );
}
