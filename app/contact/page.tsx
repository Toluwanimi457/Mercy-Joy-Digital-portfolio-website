import { Suspense } from "react";
import Link from "next/link";
import { CalendarDays, Check, FileText, Mail, MessageCircle, Phone } from "lucide-react";
import { activeFreelanceLinks, activeSocialLinks, siteConfig, whatsappFor, whatsappLink } from "@/lib/configuration/site";
import { pageMetadata } from "@/lib/configuration/seo";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Magnetic } from "@/components/motion/Magnetic";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Start a project with Mercy Joy Digital. Share a few details about your business and goals and you'll get a reply with next steps.",
  path: "/contact",
});

const nextSteps = [
  ["Questions about your goals", "We'll ask what you want to achieve, who your customers are and what isn't working yet."],
  ["A suggested approach", "We recommend the right service, platform or combination for your business."],
  ["A quote with a timeline", "You'll receive a written proposal with scope, cost and timing before anything starts."],
];

type Option = { key: string; label: string; detail: string; href: string; external?: boolean; Icon: typeof Mail };

export default function ContactPage() {
  const { contact, founder } = siteConfig;
  const first = founder.split(" ")[0];
  const freelance = activeFreelanceLinks();
  const socials = activeSocialLinks();

  const options: Option[] = [];
  contact.phones.forEach((p) => {
    if (p.call) options.push({ key: `call-${p.number}`, label: `Call ${siteConfig.name}${p.label ? ` (${p.label})` : ""}`, detail: p.number, href: `tel:${p.number.replace(/[^+\d]/g, "")}`, Icon: Phone });
    const wa = p.whatsapp ? whatsappFor(p.number) : null;
    if (wa) options.push({ key: `wa-${p.number}`, label: `WhatsApp${p.label ? ` (${p.label})` : ""}`, detail: p.number, href: wa, external: true, Icon: MessageCircle });
  });
  const mainWa = whatsappLink();
  if (mainWa && !contact.phones.some((p) => p.whatsapp)) options.push({ key: "wa-main", label: "WhatsApp", detail: "Chat with us", href: mainWa, external: true, Icon: MessageCircle });
  if (contact.email) options.push({ key: "email", label: "Business email", detail: contact.email, href: `mailto:${contact.email}`, Icon: Mail });
  if (contact.bookingUrl) options.push({ key: "book", label: "Book a call", detail: "Pick a time that suits your time zone", href: contact.bookingUrl, external: true, Icon: CalendarDays });
  if (contact.googleFormUrl) options.push({ key: "gform", label: "Project enquiry form", detail: "Prefer Google Forms? Use this", href: contact.googleFormUrl, external: true, Icon: FileText });

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-base pb-16 pt-[120px] md:pt-[150px]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-0 h-[460px] w-[460px] rounded-full bg-[#7c4dff] opacity-[0.14] blur-[120px]" />
        <div className="container relative grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h1 className="text-display-xl text-charcoal">
              <span className="line-mask">
                <span className="text-gradient" style={{ ["--d" as string]: "100ms" }}>
                  Let&apos;s talk about your project.
                </span>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lede text-charcoal/70 animate-fade-up [animation-delay:350ms]">
              Share a few details and you&apos;ll get a reply with next steps.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 animate-fade-up [animation-delay:450ms]">
              <Magnetic>
                <a href="#enquiry" className="btn-primary !px-8 !py-4">
                  Send an enquiry
                </a>
              </Magnetic>
              {mainWa && (
                <a href={mainWa} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-8 !py-4">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp us
                </a>
              )}
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-ivory p-8 animate-fade-up [animation-delay:500ms] lg:col-span-5">
            <p className="text-sm font-medium text-burgundy">You&apos;ll hear back from {first}</p>
            <h2 className="mt-3 font-serif text-[1.7rem] leading-snug text-charcoal">
              A real person reads every enquiry and replies{contact.responseTime ? ` ${contact.responseTime}` : " personally"}.
            </h2>
            <ul className="mt-6 space-y-3 text-[0.95rem] text-charcoal/75">
              {[
                "WordPress, WooCommerce, Wix, Shopify and Squarespace websites",
                "SEO, Google Business Profile and AI automation",
                "Remote delivery for clients worldwide",
              ].map((b) => (
                <li key={b} className="flex gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-burgundy" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Form + ways to reach us */}
      <section id="enquiry" className="scroll-mt-24 bg-base pb-24 md:pb-32">
        <div className="container grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Suspense fallback={<div className="h-[640px] rounded-2xl bg-ivory" />}>
              <EnquiryForm />
            </Suspense>
          </div>

          <aside className="space-y-12 lg:col-span-5">
            {options.length > 0 && (
              <div>
                <h2 className="font-serif text-[1.6rem] text-charcoal">Other ways to reach us</h2>
                <ul className="mt-5 space-y-3">
                  {options.map(({ key, label, detail, href, external, Icon }) => (
                    <li key={key}>
                      <a
                        href={href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group flex items-center gap-4 rounded-xl border border-line bg-ivory p-4 transition-colors duration-300 hover:border-burgundy/50"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-burgundy/15 text-burgundy transition-colors group-hover:bg-burgundy group-hover:text-white">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block font-semibold text-charcoal">{label}</span>
                          <span className="block text-sm text-charcoal/60">{detail}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {freelance.length > 0 && (
              <div>
                <h2 className="font-serif text-[1.6rem] text-charcoal">Hire {first} on</h2>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {freelance.map((f) => (
                    <li key={f.label}>
                      <a href={f.href} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full border border-line bg-ivory px-4 py-2.5 text-sm text-charcoal transition-colors hover:border-burgundy hover:text-burgundy">
                        Hire {first} on {f.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {socials.length > 0 && (
              <div>
                <h2 className="font-serif text-[1.6rem] text-charcoal">Connect with {first}</h2>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full border border-line bg-ivory px-4 py-2.5 text-sm text-charcoal transition-colors hover:border-burgundy hover:text-burgundy">
                        Connect on {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h2 className="font-serif text-[1.6rem] text-charcoal">What happens next</h2>
              <ol className="mt-5 space-y-5">
                {nextSteps.map(([t, d], i) => (
                  <li key={t} className="grid grid-cols-[2.25rem_1fr] gap-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-burgundy/40 text-sm text-burgundy">{i + 1}</span>
                    <div>
                      <p className="font-semibold text-charcoal">{t}</p>
                      <p className="mt-1 text-sm text-charcoal/65">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl bg-band p-7 text-white">
              <p className="font-serif text-[1.35rem] leading-snug">Prefer to chat first?</p>
              <p className="mt-2 text-sm text-white/70">
                Use the chat button at the bottom-right of the page. Calls can be arranged at a time that suits your
                time zone.
              </p>
              <p className="mt-4 text-sm text-white/60">
                Working with clients in the United States, United Kingdom, Canada, Australia, Nigeria, Europe, the
                Middle East and worldwide.
              </p>
            </div>

            <p className="text-sm text-charcoal/55">
              Submitting an enquiry doesn&apos;t create a contract. Read our{" "}
              <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-burgundy">
                Privacy Policy
              </Link>
              .
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
