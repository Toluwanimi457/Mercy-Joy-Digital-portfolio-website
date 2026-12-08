import { Suspense } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { activeSocialLinks, siteConfig, whatsappLink } from "@/lib/configuration/site";
import { pageMetadata } from "@/lib/configuration/seo";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Start a project with Mercy Joy Digital. Tell us about your business and goals, and we'll get back to you to discuss next steps.",
  path: "/contact",
});

const steps = [
  ["Send your enquiry", "Tell us about your business, the service you need and what you'd like to achieve."],
  ["We read it personally", "Your enquiry comes straight to our inbox and is read by a person."],
  ["We reply by email", "We'll come back with questions or a suggested next step, and a proposal when you're ready."],
];

export default function ContactPage() {
  const wa = whatsappLink();
  const socials = activeSocialLinks();
  return (
    <section className="bg-white pb-28 pt-[120px] md:pb-36 md:pt-[150px]">
      <div className="container grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <h1 className="text-display-xl text-charcoal">
              <span className="line-mask">
                <span style={{ ["--d" as string]: "100ms" }}>Let&apos;s talk about your project.</span>
              </span>
            </h1>
            <p className="mt-8 max-w-md text-lede text-charcoal/65 animate-fade-up [animation-delay:350ms]">
              Whether you&apos;re building a new website, improving your visibility or exploring smarter systems,
              start here.
            </p>
            <ol className="mt-12 space-y-7 border-t border-line pt-10">
              {steps.map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[2rem_1fr] gap-4">
                  <span className="font-serif text-2xl leading-none text-gold-dark">{i + 1}</span>
                  <div>
                    <p className="font-semibold text-charcoal">{t}</p>
                    <p className="mt-1 text-[0.95rem] text-charcoal/65">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            {socials.length > 0 && (
              <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {socials.map((so) => (
                  <a key={so.label} href={so.href} target="_blank" rel="noopener noreferrer" className="link-line pb-0.5 text-burgundy">
                    {so.label}
                  </a>
                ))}
              </p>
            )}
            {(siteConfig.contact.email || wa) && (
              <ul className="mt-10 space-y-3 border-t border-line pt-8">
                {siteConfig.contact.email && (
                  <li className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                    <a href={`mailto:${siteConfig.contact.email}`} className="link-line pb-0.5 text-burgundy">
                      {siteConfig.contact.email}
                    </a>
                  </li>
                )}
                {wa && (
                  <li className="flex items-center gap-3">
                    <MessageCircle className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="link-line pb-0.5 text-burgundy">
                      Message us on WhatsApp
                    </a>
                  </li>
                )}
              </ul>
            )}
          </div>
        </div>
        <div className="lg:col-span-7">
          <Suspense fallback={<div className="h-[640px] bg-ivory" />}>
            <EnquiryForm />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
