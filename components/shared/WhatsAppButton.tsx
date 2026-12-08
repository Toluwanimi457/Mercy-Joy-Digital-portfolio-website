import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/configuration/site";

/**
 * Floating WhatsApp button (bottom-left, so it never overlaps the chatbot).
 * Renders nothing until NEXT_PUBLIC_WHATSAPP_NUMBER is configured — no
 * invented phone number is ever used.
 */
export function WhatsAppButton() {
  const href = whatsappLink();
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Mercy Joy Digital on WhatsApp"
      className="fixed bottom-6 left-6 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-[#1f7a4d] px-4 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
