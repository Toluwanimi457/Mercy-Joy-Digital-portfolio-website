import type { ReactNode } from "react";
import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { activeFreelanceLinks, activeSocialLinks, siteConfig, whatsappLink } from "@/lib/configuration/site";
import { services } from "@/lib/configuration/services";
import { Logo } from "@/components/shared/Logo";
import { FooterEnquiryForm } from "@/components/forms/FooterEnquiryForm";
import { CookieSettingsLink } from "@/components/shared/CookieNotice";

export function Footer() {
  const wa = whatsappLink();
  const email = siteConfig.contact.email;
  const socials = [...activeFreelanceLinks(), ...activeSocialLinks()];
  const hasDirectContact = Boolean(email || wa || socials.length);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-burgundy/10 bg-ivory-deep text-charcoal/75">
      {/* Footer enquiry form */}
      <section aria-labelledby="footer-enquiry-heading" className="border-b border-burgundy/10">
        <div className="container grid gap-10 py-16 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="kicker">Contact us</p>
            <h2 id="footer-enquiry-heading" className="mt-4 font-serif text-[2.6rem] leading-tight text-charcoal">
              Start a conversation.
            </h2>
            <p className="mt-4 max-w-sm leading-relaxed text-charcoal/65">
              Tell us a little about your business and what you need. We&apos;ll reply by email. For more detail, use
              the{" "}
              <Link href="/contact" className="text-burgundy underline underline-offset-4">
                full contact page
              </Link>
              .
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <FooterEnquiryForm />
          </div>
        </div>
      </section>

      <div className="container grid gap-14 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo variant="full" height={92} />
          <p className="mt-6 max-w-xs font-serif text-2xl leading-snug text-burgundy">{siteConfig.tagline}</p>
        </div>

        <FooterCol title="Explore" className={hasDirectContact ? "lg:col-span-2" : "lg:col-span-3 lg:col-start-7"}>
          {siteConfig.nav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="link-underline hover:text-burgundy">
                {n.label}
              </Link>
            </li>
          ))}
        </FooterCol>

        <FooterCol title="Services" className="lg:col-span-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="link-underline hover:text-burgundy">
                {s.footerLabel}
              </Link>
            </li>
          ))}
        </FooterCol>

        {hasDirectContact && (
          <FooterCol title="Contact & platforms" className="lg:col-span-3">
            {email && (
              <li>
                <a href={`mailto:${email}`} className="inline-flex items-center gap-2 hover:text-burgundy">
                  <Mail className="h-4 w-4 text-gold-dark" /> {email}
                </a>
              </li>
            )}
            {wa && (
              <li>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-burgundy">
                  <MessageCircle className="h-4 w-4 text-gold-dark" /> Chat on WhatsApp
                </a>
              </li>
            )}
            {socials.length > 0 && (
              <li className="flex flex-wrap gap-x-4 gap-y-1 pt-2">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-burgundy">
                    {s.label}
                  </a>
                ))}
              </li>
            )}
          </FooterCol>
        )}
      </div>

      <div className="border-t border-burgundy/10">
        <div className="container flex flex-col gap-4 py-6 text-sm text-charcoal/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            {siteConfig.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-underline hover:text-burgundy">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsLink className="link-line hover:text-burgundy" />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="mb-5 font-sans text-sm font-semibold text-charcoal">{title}</h2>
      <ul className="space-y-3 text-[0.95rem]">{children}</ul>
    </div>
  );
}
