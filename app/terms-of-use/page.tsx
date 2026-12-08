import Link from "next/link";
import { siteConfig } from "@/lib/configuration/site";
import { pageMetadata } from "@/lib/configuration/seo";
import { LegalLayout, P } from "@/components/shared/LegalLayout";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description: "The terms that apply when you use the Mercy Joy Digital website.",
  path: "/terms-of-use",
});

const toc = [
  { id: "introduction", label: "Introduction" },
  { id: "acceptance", label: "Acceptance of terms" },
  { id: "website-use", label: "Website use" },
  { id: "ip", label: "Intellectual property" },
  { id: "service-descriptions", label: "Service descriptions" },
  { id: "enquiries", label: "Project enquiries" },
  { id: "agreements", label: "Service proposals and agreements" },
  { id: "payments", label: "Payments and refunds" },
  { id: "third-party", label: "Third-party services" },
  { id: "availability", label: "Website availability" },
  { id: "liability", label: "Limitation of liability" },
  { id: "disclaimer", label: "Disclaimer" },
  { id: "prohibited", label: "Prohibited activities" },
  { id: "changes", label: "Changes to the terms" },
  { id: "contact", label: "Contact information" },
];

export default function TermsPage() {
  const email = siteConfig.contact.email;
  return (
    <LegalLayout title="Terms of Use" toc={toc}>
      <h2 id="introduction">1. Introduction</h2>
      <p>
        These Terms of Use govern your use of the {siteConfig.name} website. The website is operated by{" "}
        <P>[Legal name of the business / owner]</P>.
      </p>

      <h2 id="acceptance">2. Acceptance of terms</h2>
      <p>
        By accessing or using this website, you agree to these Terms of Use and to our{" "}
        <Link href="/privacy-policy" className="text-burgundy underline">Privacy Policy</Link>. If you do not agree,
        please do not use the website.
      </p>

      <h2 id="website-use">3. Website use</h2>
      <p>
        You may use this website for lawful purposes, to learn about our services and to contact us. You agree not to
        use it in any way that could damage the website, impair its availability or interfere with other users.
      </p>

      <h2 id="ip">4. Intellectual property</h2>
      <p>
        Unless otherwise stated, the content of this website — including text, design, graphics, logos and code — is
        owned by or licensed to {siteConfig.name} and is protected by intellectual property laws. You may view and
        print pages for personal, non-commercial reference. You may not copy, reproduce, modify or distribute website
        content without prior written permission.
      </p>
      <p>
        Third-party trademarks (for example, platform names such as WordPress, Shopify or Google) belong to their
        respective owners and are mentioned only to describe our services.
      </p>

      <h2 id="service-descriptions">5. Service descriptions</h2>
      <p>
        Service descriptions on this website are general information about what we offer. They are not an offer
        capable of acceptance. The exact scope, deliverables and timelines of any service are set out in a separate
        written proposal or agreement. Demonstration projects shown in the portfolio are concept pieces, not client
        work.
      </p>

      <h2 id="enquiries">6. Project enquiries</h2>
      <p>
        <strong>Submitting an enquiry through this website — whether via the contact form, chat assistant, email or
        WhatsApp — does not create a binding contract</strong> and does not oblige either you or us to proceed. We
        may decline any enquiry at our discretion.
      </p>

      <h2 id="agreements">7. Service proposals and agreements</h2>
      <p>
        Any engagement is governed by a separate proposal, quotation or service agreement agreed in writing by both
        parties. If there is any conflict between these Terms of Use and a signed service agreement, the service
        agreement takes precedence for that engagement.
      </p>

      <h2 id="payments">8. Payments and refunds</h2>
      <p>
        Fees, payment schedules, cancellation and refund terms are set out in the separate agreement for each project.
        No prices are published on this website. <P>[Insert any general payment or refund principles once confirmed.]</P>
      </p>

      <h2 id="third-party">9. Third-party services</h2>
      <p>
        This website may link to or integrate third-party services (such as WhatsApp, hosting, email delivery or an
        AI chat provider). We are not responsible for the content, policies or practices of third-party services, and
        your use of them is subject to their own terms.
      </p>

      <h2 id="availability">10. Website availability</h2>
      <p>
        We aim to keep the website available and accurate, but we do not guarantee that it will be uninterrupted,
        error-free or free of harmful components. We may change, suspend or withdraw any part of the website without
        notice.
      </p>

      <h2 id="liability">11. Limitation of liability</h2>
      <p>
        To the fullest extent permitted by applicable law, {siteConfig.name} will not be liable for any indirect,
        incidental or consequential loss arising from your use of, or inability to use, this website or any content
        on it. Nothing in these terms excludes liability that cannot be excluded by law.
      </p>

      <h2 id="disclaimer">12. Disclaimer</h2>
      <p>
        Website content, including responses from the chat assistant, is provided for general information only and
        does not constitute professional, legal or financial advice. Chat responses are generated automatically and may
        contain errors; please confirm important details with us directly. We do not guarantee specific outcomes such
        as search rankings, traffic or revenue.
      </p>

      <h2 id="prohibited">13. Prohibited activities</h2>
      <ul>
        <li>Using the website for any unlawful, fraudulent or harmful purpose.</li>
        <li>Submitting false information, spam or malicious content through forms or chat.</li>
        <li>Attempting to gain unauthorised access to the website, its servers or connected systems.</li>
        <li>Scraping, automated data collection or overloading the website or its APIs.</li>
        <li>Attempting to misuse the chat assistant, including to generate content unrelated to our services.</li>
      </ul>

      <h2 id="changes">14. Changes to the terms</h2>
      <p>
        We may update these Terms of Use from time to time. Continued use of the website after changes are published
        means you accept the updated terms.
      </p>
      <p>
        Governing law and jurisdiction: <P>[To be confirmed by the business owner / legal adviser]</P>.
      </p>

      <h2 id="contact">15. Contact information</h2>
      <p>
        Questions about these terms can be sent to{" "}
        {email ? <a href={`mailto:${email}`} className="text-burgundy underline">{email}</a> : <P>[Business contact email]</P>}{" "}
        or through the <Link href="/contact" className="text-burgundy underline">enquiry form</Link>.
      </p>
    </LegalLayout>
  );
}
