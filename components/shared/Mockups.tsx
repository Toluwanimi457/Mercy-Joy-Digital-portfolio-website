import type { ReactNode } from "react";

/** Browser window frame, used to present real project screenshots. */

export function BrowserFrame({
  children,
  url = "yourbusiness.com",
  className = "",
  dark = false,
}: {
  children: ReactNode;
  url?: string;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border shadow-mockup ${dark ? "border-white/10 bg-[#1d1a1e]" : "border-black/5 bg-white"} ${className}`}
      aria-hidden="true"
    >
      <div className={`flex items-center gap-2 px-4 py-2.5 ${dark ? "bg-[#2a252b]" : "bg-[#f1ece6]"}`}>
        <span className="h-2.5 w-2.5 rounded-full bg-[#e5a39f]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#e7cf8f]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#a9cfa5]" />
        <span
          className={`ml-3 flex-1 truncate rounded-full px-3 py-1 text-[10px] ${dark ? "bg-white/5 text-white/40" : "bg-white text-charcoal/40"}`}
        >
          {url}
        </span>
      </div>
      {children}
    </div>
  );
}
