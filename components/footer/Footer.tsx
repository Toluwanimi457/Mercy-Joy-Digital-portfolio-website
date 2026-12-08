import type { ReactNode } from "react";
import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { activeSocialLinks, siteConfig, whatsappLink } from "@/lib/configuration/site";
import { services } from "@/lib/configuration/services";
import { Logo } from "@/components/shared/Logo";

export function Footer() {
  const wa = whatsappLink();
  const socials = activeSocialLinks();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-ivory/75">
      <div className="container grid gap-14 py-20 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo variant="mainOnDark" height={48} />
          <p className="mt-6 max-w-xs font-serif text-2xl leading-snug text-ivory">{siteConfig.tagline}</p>
          <Link href="/contact" className="btn-gold mt-8 !py-3">
            Start Your Project
          </Link>
        </div>

        <FooterCol title="Explore" className="lg:col-span-2">
          {siteConfig.nav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="link-underline hover:text-ivory">
                {n.label}
              </Link>
            </li>
          ))}
        </FooterCol>

        <FooterCol title="Services" className="lg:col-span-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="link-underline hover:text-ivory">
                {s.footerLabel}
              </Link>
            </li>
          ))}
        </FooterCol>

        <FooterCol title="Contact" className="lg:col-span-3">
          <li>
            {siteConfig.contact.email ? (
              <a href={`mailto:${siteConfig.contact.email}`} className="inline-flex items-center gap-2 hover:text-ivory">
                <Mail className="h-4 w-4 text-gold" /> {siteConfig.contact.email}
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 text-ivory/45">
                <Mail className="h-4 w-4 text-gold/60" /> Email: [to be added]
              </span>
            )}
          </li>
          <li>
            {wa ? (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-ivory">
                <MessageCircle className="h-4 w-4 text-gold" /> Chat on WhatsApp
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 text-ivory/45">
                <MessageCircle className="h-4 w-4 text-gold/60" /> WhatsApp: [to be added]
              </span>
            )}
          </li>
          <li>
            <Link href="/contact" className="link-underline hover:text-ivory">
              Enquiry form
            </Link>
          </li>
          {socials.length > 0 && (
            <li className="flex flex-wrap gap-x-4 gap-y-1 pt-2">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-ivory">
                  {s.label}
                </a>
              ))}
            </li>
          )}
        </FooterCol>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container flex flex-col gap-4 py-6 text-sm text-ivory/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            {siteConfig.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-underline hover:text-ivory">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.24em] text-gold">{title}</h2>
      <ul className="space-y-3 text-[0.95rem]">{children}</ul>
    </div>
  );
}
