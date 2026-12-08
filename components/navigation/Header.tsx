"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/configuration/site";
import { Logo } from "@/components/shared/Logo";

/** Pages whose top section is burgundy, so the transparent header uses light text. */
const DARK_TOP = ["/", "/about", "/services", "/testimonials", "/portfolio", "/faq", "/contact"];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const darkTop = DARK_TOP.includes(pathname) || pathname.startsWith("/services/");
  const light = darkTop && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled && !open ? "bg-ivory/90 py-3 shadow-[0_1px_0_rgba(84,43,69,0.08)] backdrop-blur-md" : "py-5 md:py-7"
      } ${open ? "bg-ivory" : ""}`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-burgundy focus:px-4 focus:py-2 focus:text-ivory"
      >
        Skip to content
      </a>
      <nav aria-label="Main" className="container flex items-center justify-between gap-6">
        <span className="hidden sm:inline-flex">
          <Logo variant={light ? "mainOnDark" : "main"} height={scrolled ? 40 : 46} priority />
        </span>
        <span className="inline-flex sm:hidden">
          <Logo variant={light ? "mainOnDark" : "compact"} height={light ? 40 : 42} priority />
        </span>

        <ul className="hidden items-center gap-8 lg:flex">
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`link-underline pb-1 text-[0.82rem] font-medium uppercase tracking-[0.16em] transition-colors ${
                  light ? "text-ivory/85 hover:text-ivory" : "text-charcoal/75 hover:text-burgundy"
                } ${isActive(item.href) ? (light ? "text-ivory" : "text-burgundy") : ""}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link href="/contact" className={`hidden md:inline-flex ${light ? "btn-gold" : "btn-primary"} !px-6 !py-3`}>
            Let&apos;s Talk <ArrowUpRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden ${
              light ? "border-ivory/30 text-ivory" : "border-burgundy/20 text-burgundy"
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 -z-10 overflow-y-auto bg-ivory pt-24 lg:hidden"
      >
        <div className="container flex min-h-full flex-col justify-between pb-10 pt-8">
          <ul className="space-y-1">
            {siteConfig.nav.map((item, i) => (
              <li key={item.href} className="animate-fade-up" style={{ animationDelay: `${i * 50}ms` }}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`flex items-baseline justify-between border-b border-burgundy/10 py-4 font-serif text-4xl ${
                    isActive(item.href) ? "text-burgundy" : "text-charcoal"
                  }`}
                >
                  {item.label}
                  <span className="font-sans text-xs tracking-widest text-gold-dark">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact" className="btn-primary mt-10 w-full">
            Let&apos;s Talk <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
