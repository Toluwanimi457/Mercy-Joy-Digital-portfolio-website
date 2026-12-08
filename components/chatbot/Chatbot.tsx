"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Loader2, MessageCircle, Send, UserRound, X } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/configuration/site";
import { ChatLeadForm } from "./ChatLeadForm";

type Msg = { role: "user" | "assistant"; content: string; link?: { label: string; href: string }; error?: boolean };
type Mode = "unknown" | "live" | "demo";

export function Chatbot() {
  const { chatbot, name } = siteConfig;
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("unknown");
  const [messages, setMessages] = useState<Msg[]>([{ role: "assistant", content: chatbot.welcome }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showLead, setShowLead] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const wa = whatsappLink();

  // Discover whether the live AI is configured (server decides; no keys on the client).
  useEffect(() => {
    if (!open || mode !== "unknown") return;
    fetch("/api/chat", { method: "GET" })
      .then((r) => r.json())
      .then((d: { mode?: Mode }) => setMode(d.mode === "live" ? "live" : "demo"))
      .catch(() => setMode("demo"));
  }, [open, mode]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading, showLead]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 150);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const send = useCallback(
    async (text: string) => {
      const content = text.trim().slice(0, chatbot.maxMessageLength);
      if (!content || loading) return;
      const next: Msg[] = [...messages, { role: "user", content }];
      setMessages(next);
      setInput("");
      setLoading(true);
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            messages: next
              .filter((m) => !m.error)
              .slice(1) // skip the static welcome message
              .slice(-chatbot.maxHistory)
              .map(({ role, content }) => ({ role, content })),
          }),
        });
        const data = (await res.json()) as {
          reply?: string;
          error?: string;
          mode?: Mode;
          link?: { label: string; href: string };
        };
        if (data.mode) setMode(data.mode);
        if (!res.ok || !data.reply) throw new Error(data.error || "Something went wrong.");
        setMessages((m) => [...m, { role: "assistant", content: data.reply!, link: data.link }]);
      } catch (err) {
        setMessages((m) => [
          ...m,
          {
            role: "assistant",
            error: true,
            content: err instanceof Error ? err.message : "Something went wrong. Please try again.",
          },
        ]);
      } finally {
        setLoading(false);
      }
    },
    [messages, loading, chatbot.maxHistory, chatbot.maxMessageLength],
  );

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void send(input);
  };

  const userHasSpoken = messages.some((m) => m.role === "user");

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mjd-chat"
        aria-label={open ? "Close chat" : `Chat with ${name}`}
        className="group fixed bottom-6 right-6 z-50 inline-flex h-16 w-16 items-center justify-center rounded-full bg-burgundy text-ivory shadow-mockup ring-1 ring-gold/40 transition-transform duration-300 hover:-translate-y-1"
      >
        <span className="absolute inset-0 rounded-full border border-gold/50 opacity-0 transition-all duration-500 group-hover:scale-110 group-hover:opacity-100" />
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      <section
        id="mjd-chat"
        role="dialog"
        aria-modal="false"
        aria-label={`${name} chat assistant`}
        className={`fixed inset-x-3 bottom-24 z-50 ${open ? "flex" : "hidden"} max-h-[min(640px,calc(100dvh-7.5rem))] flex-col overflow-hidden rounded-2xl bg-ivory shadow-mockup ring-1 ring-burgundy/10 animate-fade-up sm:inset-x-auto sm:right-6 sm:w-[390px]`}
      >
        <header className="grain relative bg-burgundy px-5 pb-4 pt-5 text-ivory">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-serif text-xl leading-tight">{name}</p>
              <p className="mt-1 flex items-center gap-2 text-xs text-ivory/70">
                <span className={`h-1.5 w-1.5 rounded-full ${mode === "live" ? "bg-emerald-400" : "bg-gold"}`} />
                {mode === "live" ? "AI assistant" : mode === "demo" ? "Demo mode — scripted answers" : "Connecting…"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-full p-1.5 text-ivory/70 hover:bg-white/10 hover:text-ivory"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          {mode === "demo" && (
            <p className="mt-3 rounded-md bg-white/10 px-3 py-2 text-[11px] leading-snug text-ivory/80">
              The AI assistant isn&apos;t connected yet. You&apos;re seeing pre-written answers about our services.
            </p>
          )}
        </header>

        <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-5" aria-live="polite">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "rounded-br-sm bg-burgundy text-ivory"
                    : m.error
                      ? "rounded-bl-sm border border-red-200 bg-red-50 text-red-800"
                      : "rounded-bl-sm bg-white text-charcoal shadow-sm"
                }`}
              >
                {m.content}
                {m.link && (
                  <Link
                    href={m.link.href}
                    onClick={() => setOpen(false)}
                    className="mt-2 flex items-center gap-1 text-xs font-semibold text-burgundy underline-offset-4 hover:underline"
                  >
                    {m.link.label} <ArrowUpRight className="h-3 w-3" />
                  </Link>
                )}
              </div>
            </div>
          ))}

          {!userHasSpoken && (
            <div className="flex flex-wrap gap-2 pt-1">
              {chatbot.suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => void send(s)}
                  className="rounded-full border border-burgundy/20 bg-white px-3 py-1.5 text-left text-xs text-burgundy transition-colors hover:border-burgundy hover:bg-burgundy hover:text-ivory"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-charcoal/50">
              <Loader2 className="h-4 w-4 animate-spin" /> Typing…
            </div>
          )}

          {showLead && (
            <ChatLeadForm
              onDone={(msg) => {
                setShowLead(false);
                setMessages((m) => [...m, { role: "assistant", content: msg }]);
              }}
              onCancel={() => setShowLead(false)}
            />
          )}
        </div>

        <div className="border-t border-burgundy/10 bg-white/60 px-4 pb-3 pt-3">
          <div className="mb-2 flex flex-wrap gap-2 text-[11px]">
            {!showLead && (
              <button
                type="button"
                onClick={() => setShowLead(true)}
                className="inline-flex items-center gap-1 rounded-full bg-rose-light px-2.5 py-1 font-semibold text-burgundy hover:bg-rose"
              >
                <UserRound className="h-3 w-3" /> Leave my details
              </button>
            )}
            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-rose-light px-2.5 py-1 font-semibold text-burgundy hover:bg-rose"
              >
                <MessageCircle className="h-3 w-3" /> WhatsApp a person
              </a>
            )}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1 rounded-full bg-rose-light px-2.5 py-1 font-semibold text-burgundy hover:bg-rose"
            >
              Contact form
            </Link>
          </div>
          <form onSubmit={onSubmit} className="flex items-end gap-2">
            <label htmlFor="mjd-chat-input" className="sr-only">
              Type your message
            </label>
            <textarea
              id="mjd-chat-input"
              ref={inputRef}
              rows={1}
              value={input}
              maxLength={chatbot.maxMessageLength}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void send(input);
                }
              }}
              placeholder="Ask about our services…"
              className="max-h-28 min-h-[44px] flex-1 resize-none rounded-xl border border-burgundy/15 bg-white px-3 py-2.5 text-sm focus:border-burgundy focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-burgundy text-ivory transition-opacity disabled:opacity-40"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </button>
          </form>
          <p className="mt-2 text-[10.5px] leading-snug text-charcoal/50">
            {chatbot.privacyNotice}{" "}
            <Link href="/privacy-policy" className="underline" onClick={() => setOpen(false)}>
              Privacy Policy
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
