"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/configuration/site";
import { Logo } from "@/components/shared/Logo";

/** Header that tucks away as you scroll down and returns when you scroll up. */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(y > 160 && y > lastY.current);
      lastY.current = y;
    };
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

  const nav = siteConfig.nav.filter((n) => n.href !== "/contact");
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ease-expo ${
        hidden && !open ? "-translate-y-full" : ""
      } ${open ? "bg-white" : scrolled ? "bg-white/90 shadow-[0_1px_0_#E7DFD6] backdrop-blur-md" : "bg-white"}`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-burgundy focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <nav aria-label="Main" className="container flex h-[76px] items-center justify-between gap-6 md:h-[88px]">
        <span className="hidden sm:inline-flex">
          <Logo variant="header" height={54} priority />
        </span>
        <span className="inline-flex sm:hidden">
          <Logo variant="monogram" height={46} priority />
        </span>

        <ul className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`link-line pb-0.5 text-[0.95rem] transition-colors ${
                  isActive(item.href) ? "text-burgundy" : "text-charcoal/80 hover:text-burgundy"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
            className="btn-primary hidden !px-6 !py-3 md:inline-flex"
          >
            Start a project
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-11 items-center gap-2 rounded-full border border-charcoal/15 px-4 text-sm font-medium text-charcoal lg:hidden"
          >
            <span className="relative block h-3 w-4" aria-hidden="true">
              <span className={`absolute left-0 h-px w-4 bg-current transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0.5"}`} />
              <span className={`absolute left-0 h-px w-4 bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
            </span>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" hidden={!open} className="fixed inset-0 top-[76px] overflow-y-auto bg-white md:top-[88px] lg:hidden">
        <div className="container flex min-h-full flex-col justify-between pb-10 pt-6">
          <ul>
            {siteConfig.nav.map((item, i) => (
              <li key={item.href} className="animate-fade-up border-b border-line" style={{ animationDelay: `${i * 45}ms` }}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`block py-4 font-serif text-[2.6rem] leading-tight ${isActive(item.href) ? "text-burgundy" : "text-charcoal"}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact" className="btn-primary mt-10 w-full">
            Start a project
          </Link>
        </div>
      </div>
    </header>
  );
}
