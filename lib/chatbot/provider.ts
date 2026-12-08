/**
 * Configurable AI provider — server-side only.
 * Reads credentials from environment variables; never import this
 * file into a client component.
 */
import "server-only";

export type ChatMessage = { role: "user" | "assistant"; content: string };

export type ProviderName = "anthropic" | "openai";

const DEFAULT_MODELS: Record<ProviderName, string> = {
  anthropic: "claude-sonnet-5-5",
  openai: "gpt-4o-mini",
};

export function providerConfig() {
  const provider = (process.env.AI_PROVIDER || "anthropic").toLowerCase() as ProviderName;
  const apiKey = process.env.AI_API_KEY || "";
  const valid = provider === "anthropic" || provider === "openai";
  return {
    provider: valid ? provider : "anthropic",
    apiKey,
    model: process.env.AI_MODEL || DEFAULT_MODELS[valid ? provider : "anthropic"],
    live: Boolean(apiKey) && valid,
  };
}

export async function generateReply(system: string, messages: ChatMessage[]): Promise<string> {
  const cfg = providerConfig();
  if (!cfg.live) throw new Error("AI provider is not configured.");

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25_000);

  try {
    if (cfg.provider === "anthropic") {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        signal: controller.signal,
        headers: {
          "content-type": "application/json",
          "x-api-key": cfg.apiKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({ model: cfg.model, max_tokens: 500, system, messages }),
      });
      if (!res.ok) throw new Error(`Anthropic API error ${res.status}`);
      const data = (await res.json()) as { content?: { type: string; text?: string }[] };
      return (data.content || [])
        .filter((b) => b.type === "text")
        .map((b) => b.text || "")
        .join("")
        .trim();
    }

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      signal: controller.signal,
      headers: { "content-type": "application/json", authorization: `Bearer ${cfg.apiKey}` },
      body: JSON.stringify({
        model: cfg.model,
        max_tokens: 500,
        temperature: 0.4,
        messages: [{ role: "system", content: system }, ...messages],
      }),
    });
    if (!res.ok) throw new Error(`OpenAI API error ${res.status}`);
    const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    return (data.choices?.[0]?.message?.content || "").trim();
  } finally {
    clearTimeout(timeout);
  }
}
