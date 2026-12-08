"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "mjd-cookie-choice";

/**
 * Cookie notice and settings. The site uses only essential storage today, so
 * the choice is informational; if analytics are added later, only load them
 * when the stored choice is "all". Reopen with the footer "Cookie settings" link.
 */
export function CookieNotice() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let choice: string | null = null;
    try {
      choice = window.localStorage.getItem(KEY);
    } catch {
      /* storage unavailable */
    }
    if (!choice) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener("open-cookie-settings", reopen);
    return () => window.removeEventListener("open-cookie-settings", reopen);
  }, []);

  const save = (value: "essential") => {
    try {
      window.localStorage.setItem(KEY, value);
    } catch {
      /* ignore */
    }
    setOpen(false);
  };

  if (!open) return null;
  return (
    <div role="dialog" aria-label="Cookie settings" className="fixed bottom-6 left-6 right-24 z-50 max-w-md rounded-xl border border-line bg-ivory p-6 shadow-lift sm:right-auto">
      <p className="font-serif text-xl text-charcoal">Cookie settings</p>
      <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
        We only use essential storage to make this site work. No advertising or tracking cookies are set. See our{" "}
        <Link href="/privacy-policy" className="text-burgundy underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" onClick={() => save("essential")} className="btn-primary !px-5 !py-2.5 text-sm">
          Got it
        </button>
      </div>
    </div>
  );
}

/** Footer link that reopens the cookie settings. */
export function CookieSettingsLink({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))} className={className}>
      Cookie settings
    </button>
  );
}
