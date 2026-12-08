/**
 * Simple sliding-window rate limiter (in memory).
 *
 * On serverless platforms each instance keeps its own memory, so this is a
 * best-effort guard against bursts and casual abuse. For strict, global limits
 * in production, swap this for a shared store such as Upstash Redis or
 * Vercel KV — the function signature can stay the same.
 */
type Bucket = { hits: number[] };
const store = new Map<string, Bucket>();

export function rateLimit(key: string, limit: number, windowMs: number): { ok: boolean; retryAfter: number } {
  const now = Date.now();
  const bucket = store.get(key) ?? { hits: [] };
  bucket.hits = bucket.hits.filter((t) => now - t < windowMs);
  if (bucket.hits.length >= limit) {
    const retryAfter = Math.ceil((windowMs - (now - bucket.hits[0])) / 1000);
    store.set(key, bucket);
    return { ok: false, retryAfter };
  }
  bucket.hits.push(now);
  store.set(key, bucket);
  if (store.size > 5000) {
    for (const [k, b] of store) if (!b.hits.some((t) => now - t < windowMs)) store.delete(k);
  }
  return { ok: true, retryAfter: 0 };
}

export function clientKey(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] || req.headers.get("x-real-ip") || "anonymous").trim();
}
