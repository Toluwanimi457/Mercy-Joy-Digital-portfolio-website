import { Suspense } from "react";
import { Mail, MessageCircle, MessagesSquare } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/configuration/site";
import { pageMetadata } from "@/lib/configuration/seo";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata = pageMetadata({
  title: "Let's Talk",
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
              <h2 className="text-4xl text-burgundy">Other ways to reach us</h2>
              <ul className="mt-10 space-y-8">
                <li className="flex gap-4">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-gold-dark" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50">Email</p>
                    {siteConfig.contact.email ? (
                      <a href={`mailto:${siteConfig.contact.email}`} className="mt-1 block text-lg text-burgundy underline-offset-4 hover:underline">
                        {siteConfig.contact.email}
                      </a>
                    ) : (
                      <p className="mt-1 text-charcoal/50">
                        <span className="placeholder-tag">[Business email to be added]</span>
                      </p>
                    )}
                  </div>
                </li>
                <li className="flex gap-4">
                  <MessageCircle className="mt-1 h-5 w-5 shrink-0 text-gold-dark" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50">WhatsApp</p>
                    {wa ? (
                      <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-1 block text-lg text-burgundy underline-offset-4 hover:underline">
                        Message us on WhatsApp
                      </a>
                    ) : (
                      <p className="mt-1 text-charcoal/50">
                        <span className="placeholder-tag">[WhatsApp number to be added]</span>
                      </p>
                    )}
                  </div>
                </li>
                <li className="flex gap-4">
                  <MessagesSquare className="mt-1 h-5 w-5 shrink-0 text-gold-dark" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50">Chat</p>
                    <p className="mt-1 text-charcoal/70">Use the chat button at the bottom-right of any page.</p>
                  </div>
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
