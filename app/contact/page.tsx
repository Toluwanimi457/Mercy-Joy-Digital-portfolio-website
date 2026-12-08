import { Suspense } from "react";
import { Mail, MessageCircle, MessagesSquare } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/configuration/site";
import { pageMetadata } from "@/lib/configuration/seo";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Start a project with Mercy Joy Digital. Tell us about your business and goals, and we'll get back to you to discuss next steps.",
  path: "/contact",
});

export default function ContactPage() {
  const wa = whatsappLink();
  return (
    <>
      <PageHero
        eyebrow="Let's talk"
        title={
          <>
            Let&apos;s Create Something <em className="font-normal italic text-rose">Exceptional.</em>
          </>
        }
        intro="Whether you are building a new website, improving your online visibility or exploring smarter business systems, Mercy Joy Digital is ready to help."
      />
      <section className="bg-ivory-deep py-20 md:py-28">
        <div className="container grid gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <Reveal>
              <h2 className="text-4xl text-burgundy">How it works</h2>
              <ol className="mt-10 space-y-8">
                {[
                  ["Send your enquiry", "Tell us about your business, the service you need and what you'd like to achieve."],
                  ["We review it", "Your enquiry comes straight to our inbox, and we read every message personally."],
                  ["We reply by email", "We'll get back to you to discuss your project and the next steps."],
                ].map(([t, d], i) => (
                  <li key={t} className="flex gap-4">
                    <span className="font-serif text-3xl leading-none text-gold-dark">0{i + 1}</span>
                    <div>
                      <p className="font-semibold text-charcoal">{t}</p>
                      <p className="mt-1 text-sm leading-relaxed text-charcoal/65">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <ul className="mt-12 space-y-5 border-t border-burgundy/15 pt-8">
                {siteConfig.contact.email && (
                  <li className="flex items-center gap-3">
                    <Mail className="h-5 w-5 shrink-0 text-gold-dark" />
                    <a href={`mailto:${siteConfig.contact.email}`} className="text-burgundy underline-offset-4 hover:underline">
                      {siteConfig.contact.email}
                    </a>
                  </li>
                )}
                {wa && (
                  <li className="flex items-center gap-3">
                    <MessageCircle className="h-5 w-5 shrink-0 text-gold-dark" />
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="text-burgundy underline-offset-4 hover:underline">
                      Message us on WhatsApp
                    </a>
                  </li>
                )}
                <li className="flex items-center gap-3">
                  <MessagesSquare className="h-5 w-5 shrink-0 text-gold-dark" />
                  <span className="text-charcoal/70">Or use the chat button at the bottom-right of any page.</span>
                </li>
              </ul>
              <p className="mt-12 border-t border-burgundy/15 pt-6 text-sm leading-relaxed text-charcoal/60">
                We work with businesses internationally. Submitting an enquiry doesn&apos;t create a service contract
                — it simply starts the conversation.
              </p>
            </Reveal>
          </aside>
          <div className="lg:col-span-8">
            <Suspense fallback={<div className="h-[640px] bg-white" />}>
              <EnquiryForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
