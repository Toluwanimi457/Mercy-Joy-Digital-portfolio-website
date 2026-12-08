"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/configuration/site";
import { Logo } from "@/components/shared/Logo";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);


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
        open ? "bg-ivory py-3" : scrolled ? "bg-ivory/90 py-2 shadow-[0_1px_0_rgba(84,43,69,0.1)] backdrop-blur-md" : "bg-ivory py-3 md:py-4"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-burgundy focus:px-4 focus:py-2 focus:text-ivory"
      >
        Skip to content
      </a>
      <nav aria-label="Main" className="container flex items-center justify-between gap-6">
        <span className="hidden sm:inline-flex">
          <Logo variant="header" height={scrolled ? 52 : 60} priority />
        </span>
        <span className="inline-flex sm:hidden">
          <Logo variant="monogram" height={48} priority />
        </span>

        <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`link-underline pb-1 text-[0.78rem] font-medium uppercase tracking-[0.14em] transition-colors text-charcoal/75 hover:text-burgundy ${isActive(item.href) ? "text-burgundy" : ""}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link href="/contact" className="btn-primary hidden !px-6 !py-3 md:inline-flex lg:hidden xl:inline-flex">
            Let&apos;s Talk <ArrowUpRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-burgundy/20 text-burgundy transition-colors lg:hidden"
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
