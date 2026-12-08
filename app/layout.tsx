import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Nunito, Open_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig, activeSocialLinks, activeFreelanceLinks } from "@/lib/configuration/site";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/footer/Footer";
import { Chatbot } from "@/components/chatbot/Chatbot";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { JsonLd } from "@/components/shared/JsonLd";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Cursor } from "@/components/motion/Cursor";
import { CookieNotice } from "@/components/shared/CookieNotice";

// Headings: Nunito. (The "serif" variable name is kept so existing
// `font-serif` heading classes pick up Nunito without renaming.)
const serif = Nunito({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

// Body and descriptions: Open Sans.
const sans = Open_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#05070F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const org: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteConfig.logo.full.src}`,
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    founder: { "@type": "Person", name: siteConfig.founder },
  };
  const sameAs = [...activeSocialLinks(), ...activeFreelanceLinks()].map((s) => s.href);
  if (sameAs.length) org.sameAs = sameAs;
  if (siteConfig.contact.email) org.email = siteConfig.contact.email;

  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        {/* Enables scroll-reveal styles only when JavaScript is available. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <JsonLd data={org} />
        <SmoothScroll />
        <Cursor />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <Chatbot />
        <CookieNotice />
      </body>
    </html>
  );
}
