import Link from "next/link";
import { siteConfig } from "@/lib/configuration/site";
import { pageMetadata } from "@/lib/configuration/seo";
import { LegalLayout, P } from "@/components/shared/LegalLayout";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Mercy Joy Digital collects, uses and protects personal information submitted through this website.",
  path: "/privacy-policy",
});

const toc = [
  { id: "introduction", label: "Introduction" },
  { id: "information-collected", label: "Information we collect" },
  { id: "enquiry-forms", label: "Enquiry forms and chat" },
  { id: "contact-information", label: "Contact information" },
  { id: "how-used", label: "How we use information" },
  { id: "communication", label: "Communication and follow-up" },
  { id: "cookies", label: "Cookies and similar technologies" },
  { id: "analytics", label: "Website analytics" },
  { id: "third-parties", label: "Third-party services and integrations" },
  { id: "security", label: "Data security" },
  { id: "retention", label: "Data retention" },
  { id: "rights", label: "Your privacy rights" },
  { id: "sharing", label: "Data sharing" },
  { id: "children", label: "Children's privacy" },
  { id: "updates", label: "Policy updates" },
  { id: "contact", label: "Contact us about privacy" },
];

export default function PrivacyPolicyPage() {
  const email = siteConfig.contact.email;
  return (
    <LegalLayout title="Privacy Policy" toc={toc}>
      <h2 id="introduction">1. Introduction</h2>
      <p>
        This Privacy Policy explains how {siteConfig.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;)
        collects, uses and protects personal information when you visit this website, use the chat assistant, or
        submit an enquiry. The business is operated by <P>[Legal name of the business / owner]</P>.
      </p>
      <p>By using this website, you acknowledge the practices described in this policy.</p>

      <h2 id="information-collected">2. Information we collect</h2>
      <p>We collect only the information needed to respond to enquiries and operate the website:</p>
      <ul>
        <li>
          <strong>Information you provide</strong> — such as your name, business name, email address, phone or
          WhatsApp number, the service you are interested in, an optional budget range and details about your
          project.
        </li>
        <li>
          <strong>Chat messages</strong> — the text you type into the website chat assistant.
        </li>
        <li>
          <strong>Reviews</strong> — if you leave a review, your name, optional company and role, rating and review
          text (published only with your consent and after approval), and your email address (never published, used
          only to confirm the review is genuine).
        </li>
        <li>
          <strong>Technical information</strong> — such as IP address, browser type and device information, which
          our hosting provider processes automatically to deliver the website securely and to prevent abuse.
        </li>
      </ul>

      <h2 id="enquiry-forms">3. Personal information submitted through enquiry forms and chat</h2>
      <p>
        When you submit the enquiry form (or the &ldquo;Leave my details&rdquo; form in the chat), the information
        is sent securely to us by email so we can respond. We ask for your consent before you submit.
      </p>
      <p>
        If the AI chat assistant is enabled, your chat messages are sent to an AI service provider (
        <P>[Name of AI provider, e.g. Anthropic or OpenAI]</P>) to generate a reply. Conversation history is kept in
        your browser only for the current session and is not stored by this website after you close or refresh the
        page. Please do not share sensitive personal information in the chat.
      </p>

      <h2 id="contact-information">4. Contact information</h2>
      <p>
        Contact details you provide (email address, phone or WhatsApp number) are used only to reply to your enquiry
        and, if you become a client, to communicate about your project. If you contact us via WhatsApp, your messages
        are also subject to WhatsApp&apos;s own privacy policy.
      </p>

      <h2 id="how-used">5. How we use information</h2>
      <ul>
        <li>To respond to enquiries and provide information you request.</li>
        <li>To prepare proposals and deliver agreed services.</li>
        <li>To operate, secure and improve this website, including preventing spam and abuse.</li>
        <li>To comply with applicable legal obligations.</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2 id="communication">6. Communication and follow-up</h2>
      <p>
        After you submit an enquiry, we may contact you by email, phone or WhatsApp to discuss it. We will not add
        you to marketing communications without your separate consent, and you can ask us to stop contacting you at
        any time.
      </p>

      <h2 id="cookies">7. Cookies and similar technologies</h2>
      <p>
        This website does not use advertising or tracking cookies by default. Essential technical storage may be used
        to make the site function (for example, security features provided by our hosting platform).{" "}
        <P>[Update this section if analytics, marketing pixels or other cookies are added, and add a cookie consent banner where required.]</P>
      </p>

      <h2 id="analytics">8. Website analytics, if enabled</h2>
      <p>
        <P>[If analytics are enabled, name the tool (e.g. Vercel Analytics, Google Analytics), describe what it collects, whether it uses cookies, and how users can opt out. If no analytics are used, state: &ldquo;We do not currently use website analytics.&rdquo;]</P>
      </p>

      <h2 id="third-parties">9. Third-party services and integrations</h2>
      <p>We use trusted service providers to operate this website. Depending on configuration, these may include:</p>
      <ul>
        <li>
          Website hosting — <P>[e.g. Vercel]</P>
        </li>
        <li>
          Email delivery for enquiry forms — Resend (resend.com)
        </li>
        <li>
          AI chat assistant — <P>[AI provider, if enabled]</P>
        </li>
        <li>WhatsApp — when you choose to contact us through it</li>
      </ul>
      <p>
        These providers process information on our behalf or under their own terms and privacy policies. Some may
        process data in countries other than your own.
      </p>

      <h2 id="security">10. Data security</h2>
      <p>
        We take reasonable technical and organisational measures to protect personal information, including encrypted
        connections (HTTPS), server-side handling of credentials and limiting access to enquiry data. No method of
        transmission or storage is completely secure, so we cannot guarantee absolute security.
      </p>

      <h2 id="retention">11. Data retention</h2>
      <p>
        We keep enquiry information only for as long as needed to respond and, where relevant, to manage a resulting
        client relationship or meet legal obligations. <P>[Insert retention period, e.g. &ldquo;Enquiries that do not lead to a project are deleted after X months.&rdquo;]</P>
      </p>

      <h2 id="rights">12. Your privacy rights</h2>
      <p>
        Depending on where you live, you may have rights to access, correct, delete or restrict the use of your
        personal information, to object to certain processing, or to withdraw consent. To make a request, contact us
        using the details below. We will respond within a reasonable time and in line with applicable law.
      </p>

      <h2 id="sharing">13. Data sharing</h2>
      <p>
        We share personal information only with the service providers described above, where required by law, or with
        your permission. We do not sell or rent personal information to third parties.
      </p>

      <h2 id="children">14. Children&apos;s privacy</h2>
      <p>
        This website and our services are intended for businesses and adults. We do not knowingly collect personal
        information from children. If you believe a child has provided us with personal information, please contact
        us so we can delete it.
      </p>

      <h2 id="updates">15. Policy updates</h2>
      <p>
        We may update this Privacy Policy from time to time. The &ldquo;Last updated&rdquo; date at the top of this
        page shows when it was last revised.
      </p>

      <h2 id="contact">16. Contact us about privacy</h2>
      <p>
        For privacy questions or requests, please contact us at{" "}
        {email ? <a href={`mailto:${email}`} className="text-burgundy underline">{email}</a> : <P>[Privacy contact email]</P>}{" "}
        or through the <Link href="/contact" className="text-burgundy underline">enquiry form</Link>.
      </p>
    </LegalLayout>
  );
}
