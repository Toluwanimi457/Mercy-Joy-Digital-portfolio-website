"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/configuration/site";
import { services } from "@/lib/configuration/services";
import { ChevronDown } from "lucide-react";
import { Logo } from "@/components/shared/Logo";

/** Header that tucks away as you scroll down and returns when you scroll up. */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false); // desktop services dropdown
  const [mobileServices, setMobileServices] = useState(false);
  const menuRef = useRef<HTMLLIElement>(null);
  const pointerType = useRef("");
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(y > 160 && y > lastY.current && !menuRef.current?.matches(":hover"));
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMenu(false);
  }, [pathname]);

  useEffect(() => {
    if (!menu) return;
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenu(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [menu]);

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
      } ${open ? "bg-base" : scrolled ? "bg-base/80 shadow-[0_1px_0_rgba(255,255,255,0.07)] backdrop-blur-md" : "bg-base"}`}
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
          {nav.map((item) =>
            item.href === "/services" ? (
              <li
                key={item.href}
                ref={menuRef}
                className="relative"
                onMouseEnter={() => setMenu(true)}
                onMouseLeave={() => setMenu(false)}
              >
                <div className="flex items-center gap-1">
                  <Link
                    href="/services"
                    aria-current={isActive("/services") ? "page" : undefined}
                    className={`link-line pb-0.5 text-[0.95rem] transition-colors ${isActive("/services") ? "text-burgundy" : "text-charcoal/80 hover:text-burgundy"}`}
                  >
                    Services
                  </Link>
                  <button
                    type="button"
                    aria-expanded={menu}
                    aria-controls="services-menu"
                    aria-label="Show service pages"
                    onPointerDown={(e) => {
                      pointerType.current = e.pointerType;
                    }}
                    onClick={() => {
                      // Mouse users get the menu on hover; clicking keeps it open.
                      if (pointerType.current === "mouse") setMenu(true);
                      else setMenu((v) => !v);
                      pointerType.current = "";
                    }}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-charcoal/70 hover:text-burgundy"
                  >
                    <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${menu ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                </div>
                <div
                  id="services-menu"
                  className={`absolute left-1/2 top-full w-[620px] -translate-x-1/2 pt-5 transition-all duration-300 ease-expo ${
                    menu ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
                  }`}
                >
                  <div className="grid grid-cols-2 gap-1 rounded-lg border border-line bg-base p-3 shadow-lift">
                    {services.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        aria-current={pathname === `/services/${s.slug}` ? "page" : undefined}
                        className="group rounded-md p-4 transition-colors hover:bg-ivory"
                      >
                        <span className="block font-serif text-[1.3rem] leading-tight text-charcoal group-hover:text-burgundy">{s.footerLabel}</span>
                        <span className="mt-1 block text-[0.82rem] leading-snug text-charcoal/60">{s.short}</span>
                      </Link>
                    ))}
                    <Link href="/services" className="flex items-end rounded-md bg-burgundy p-4 text-white transition-colors hover:bg-burgundy-deep">
                      <span className="font-serif text-[1.3rem] leading-tight">Compare all services</span>
                    </Link>
                  </div>
                </div>
              </li>
            ) : (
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
            ),
          )}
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

      <div id="mobile-menu" hidden={!open} className="fixed inset-0 top-[76px] overflow-y-auto bg-base md:top-[88px] lg:hidden">
        <div className="container flex min-h-full flex-col justify-between pb-10 pt-6">
          <ul>
            {siteConfig.nav.map((item, i) => (
              <li key={item.href} className="animate-fade-up border-b border-line" style={{ animationDelay: `${i * 45}ms` }}>
                <div className="flex items-center justify-between">
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`block flex-1 py-4 font-serif text-[2.4rem] leading-tight ${isActive(item.href) ? "text-burgundy" : "text-charcoal"}`}
                  >
                    {item.label}
                  </Link>
                  {item.href === "/services" && (
                    <button
                      type="button"
                      aria-expanded={mobileServices}
                      aria-controls="mobile-services"
                      aria-label="Show service pages"
                      onClick={() => setMobileServices((v) => !v)}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/15"
                    >
                      <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${mobileServices ? "rotate-180" : ""}`} aria-hidden="true" />
                    </button>
                  )}
                </div>
                {item.href === "/services" && (
                  <div id="mobile-services" className="accordion-panel" data-open={mobileServices}>
                    <div>
                      <ul className="pb-4 pl-1">
                        {services.map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={`/services/${s.slug}`}
                              aria-current={pathname === `/services/${s.slug}` ? "page" : undefined}
                              className={`block py-2.5 text-lg ${pathname === `/services/${s.slug}` ? "text-burgundy" : "text-charcoal/75"}`}
                            >
                              {s.footerLabel}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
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
