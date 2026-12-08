import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/configuration/site";
import { buildSystemPrompt, demoReply } from "@/lib/chatbot/knowledge";
import { generateReply, providerConfig, type ChatMessage } from "@/lib/chatbot/provider";
import { clientKey, rateLimit } from "@/lib/validation/rate-limit";

export const runtime = "nodejs";

/** GET → tells the widget whether the live AI is configured. */
export async function GET() {
  return NextResponse.json({ mode: providerConfig().live ? "live" : "demo" });
}

export async function POST(req: Request) {
  const limit = rateLimit(`chat:${clientKey(req)}`, 20, 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "You're sending messages quickly — please wait a moment and try again." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  let body: { messages?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const { maxMessageLength, maxHistory } = siteConfig.chatbot;
  if (!Array.isArray(body.messages) || body.messages.length === 0) {
    return NextResponse.json({ error: "No message received." }, { status: 400 });
  }

  const messages: ChatMessage[] = body.messages
    .slice(-maxHistory)
    .filter(
      (m): m is ChatMessage =>
        !!m &&
        typeof m === "object" &&
        ((m as ChatMessage).role === "user" || (m as ChatMessage).role === "assistant") &&
        typeof (m as ChatMessage).content === "string",
    )
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, maxMessageLength) }))
    .filter((m) => m.content.length > 0);

  // Providers require the conversation to start with a user turn.
  while (messages.length && messages[0].role !== "user") messages.shift();
  const last = messages[messages.length - 1];
  if (!last || last.role !== "user") {
    return NextResponse.json({ error: "Please type a message." }, { status: 400 });
  }

  const cfg = providerConfig();
  if (!cfg.live) {
    const { reply, link } = demoReply(last.content);
    return NextResponse.json({ mode: "demo", reply, link });
  }

  try {
    const reply = await generateReply(buildSystemPrompt(), messages);
    return NextResponse.json({
      mode: "live",
      reply: reply || "Sorry, I couldn't put an answer together. Could you rephrase your question?",
    });
  } catch (err) {
    console.error("[chat] provider error:", err instanceof Error ? err.message : err);
    return NextResponse.json(
      { error: "The assistant is temporarily unavailable. Please try again, or use the enquiry form." },
      { status: 502 },
    );
  }
}
