# Mercy Joy Digital

**Building Better Digital Experiences.**

The website for Mercy Joy Digital: a multi-page, editorial-style agency site built with Next.js (App Router), React, TypeScript and Tailwind CSS. It includes an AI chat assistant, a working enquiry form, WhatsApp contact, full SEO metadata and legal pages.

---

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/services` | Services overview |
| `/services/[slug]` | Five individual service pages |
| `/testimonials` | Testimonials |
| `/portfolio` | Portfolio, with category filters |
| `/portfolio/[slug]` | Case studies |
| `/faq` | FAQ, as an accordion |
| `/contact` | Enquiry form (reached from "Let's Talk"; not in the main navigation) |
| `/privacy-policy` | Privacy Policy (linked from the footer) |
| `/terms-of-use` | Terms of Use (linked from the footer) |

The site also generates `/sitemap.xml`, `/robots.txt`, the Open Graph image and the favicon (`app/icon.svg`).

## Tech stack

- Next.js 15 (App Router) · React 19 · TypeScript
- Tailwind CSS 3
- Lucide icons
- `next/font` (Cormorant Garamond + Inter), self-hosted with no layout shift
- `next/image` for raster images
- Animations use a small IntersectionObserver + CSS reveal system (`components/shared/Reveal.tsx`) instead of Framer Motion. This keeps the JavaScript bundle small, and every animation respects `prefers-reduced-motion`.

## Project structure

```
app/                    routes, metadata, sitemap, robots, OG image, API routes
  api/chat/route.ts     chatbot endpoint (server-side AI call, rate limited)
  api/contact/route.ts  enquiry endpoint (validation, rate limit, email via Resend)
components/
  navigation/ footer/ chatbot/ services/ testimonials/ portfolio/ forms/ shared/
lib/
  configuration/        ← EDIT BUSINESS CONTENT HERE
    site.ts             brand, logo paths, contact, WhatsApp, socials, testimonials, chatbot settings
    services.ts         the five services
    portfolio.ts        portfolio projects and case studies
    faq.ts              FAQ questions and answers
    seo.ts              per-page metadata helper
  chatbot/              system prompt, demo answers, AI provider adapter
  validation/           form validation and rate limiter
public/logos/           official logo (header, full, monogram) — transparent PNGs
```

## Getting started

Requires Node.js 22.

```bash
npm install
cp .env.example .env.local     # then fill in values
npm run dev                    # http://localhost:3000
```

Build and run in production mode:

```bash
npm run build
npm start
```

Type-check: `npm run typecheck`

## Environment variables

All variables are listed in `.env.example`. **Never commit `.env.local`.** It is already in `.gitignore`.

| Variable | Secret? | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | no | Production URL, used for canonical URLs, the sitemap and Open Graph |
| `NEXT_PUBLIC_CONTACT_EMAIL` | no | Public business email. Shows a labelled placeholder while empty |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | no | International format, digits only (e.g. `447700900000`). The WhatsApp button stays hidden until this is set |
| `NEXT_PUBLIC_SOCIAL_*` | no | Instagram / LinkedIn / Facebook / X URLs. Only links that are filled in are shown |
| `CONTACT_TO_EMAIL` | **yes** | Inbox that receives every enquiry (contact page, footer form, chat) |
| `RESEND_API_KEY` | **yes** | [Resend](https://resend.com) API key that sends the enquiry emails |
| `CONTACT_FROM_EMAIL` | no | Sender. Use `Mercy Joy Digital <onboarding@resend.dev>` until a domain is verified in Resend |
| `AI_PROVIDER` | no | `anthropic` (default) or `openai` |
| `AI_API_KEY` | **yes** | API key for the chosen provider |
| `AI_MODEL` | no | Optional model override |

### How the enquiry forms work

There are three ways to send an enquiry: the **Contact page** (`/contact`), the **footer form** on every page, and **"Leave my details"** in the chat. All three post to `/api/contact`. That endpoint validates the enquiry in the browser and again on the server, includes a honeypot field for spam bots, and is rate limited to 5 submissions per 10 minutes per IP. It then emails the enquiry to `CONTACT_TO_EMAIL` (code in `lib/email/deliver.ts`):

Emails are sent through **[Resend](https://resend.com)**, which has a free plan:

1. Sign up at resend.com **using the same address as `CONTACT_TO_EMAIL`**.
2. Create an API key (Sending access) and set it as `RESEND_API_KEY` in Vercel.
3. Keep `CONTACT_FROM_EMAIL` as `Mercy Joy Digital <onboarding@resend.dev>`. Before a domain is verified, Resend only delivers to the account owner's own address, which is exactly where enquiries should go.
4. Optional, later: verify your own domain in Resend and switch the sender to `hello@yourdomain.com`.

Replying to an enquiry email replies directly to the visitor.

If delivery fails, the visitor sees an honest error message and never a fake "sent" message.

### How the chatbot works

- The browser calls `/api/chat`. API keys stay on the server and never reach the frontend.
- **Live mode** turns on when `AI_API_KEY` is set. The assistant only knows what's in `lib/configuration`. It is told not to invent prices, timelines, guarantees, client results or policies.
- **Demo mode** runs when no key is set. Answers are scripted keyword matches, and the chat window clearly says "Demo mode — scripted answers".
- The chat includes a consent-based "Leave my details" form that posts to `/api/contact`, plus links to the contact form and WhatsApp.
- It is rate limited to 20 messages per minute per IP. Input length and history length are capped, and history exists only for the current browser session.

> The rate limiter is in-memory, so on serverless hosting each instance keeps its own count. For strict limits across the whole site, swap `lib/validation/rate-limit.ts` for Upstash Redis or Vercel KV.

## Updating content

- **Logo:** the official logo is in `public/logos/` in three versions: `logo-header.png` (no tagline, used in the navigation), `logo-full.png` (with tagline, used in the footer) and `logo-monogram.png` (MJ mark, used on phones). The favicon is `app/icon.png` and `app/apple-icon.png`. The logo is burgundy, so it is always placed on ivory or light backgrounds and never on a white box. To update it, replace those files, keeping the names, and adjust the sizes in `siteConfig.logo`.
- **Photos:** all photos are defined in `lib/configuration/images.ts`. They come from [Unsplash](https://unsplash.com/license) (free for commercial use; no Unsplash+ or sponsored images), and each entry records the photographer and source page. To use your own photo, put it in `public/images/` and change that entry's `src`. Portfolio entries use these photos as stand-ins until real project screenshots are added (`image`).
- **Testimonials:** add genuine, approved entries to `testimonials` in `lib/configuration/site.ts`, including `clientName`/`company` only with permission. While that list is empty, the site shows `exampleTestimonials` (the sample copy from the testimonial document). Those are always labelled "Example" and never show names, companies, photos or ratings. As soon as one real testimonial is added, the examples disappear.
- **Portfolio:** edit `lib/configuration/portfolio.ts`. For a real project, set `isDemonstration: false`, add `image` (a screenshot in `public/images/`) and optionally `liveUrl`, and fill in **verified** results only.
- **Founder photo:** replace the placeholder block in `app/about/page.tsx` with a `next/image` of an approved photo.
- **Legal pages:** complete every `[bracketed]` item and set `legalLastUpdated` in `site.ts`. Have both documents reviewed before publishing.

## Pushing to GitHub

This project targets the existing repository **Mercy Joy Digital portolio website**. From the project folder:

```bash
git init -b main            # skip if already a git repo
git add .
git commit -m "Initial commit: Mercy Joy Digital website"
git remote add origin https://github.com/<your-username>/<repo-slug>.git
git push -u origin main
```

If the repository already has a README or other commits, run `git pull origin main --allow-unrelated-histories` before pushing (or use `git push -u origin main --force` if you are happy to replace its contents).

## Live site

Production: **https://mercy-joy-digital.vercel.app** (Vercel project `mercy-joy-digital`, linked to this repo — every push to `main` deploys automatically).

## Deploying to Vercel

1. Sign in at [vercel.com](https://vercel.com) with GitHub, then choose **Add New → Project** and import the repository.
2. The framework preset is detected as **Next.js**. Keep the defaults (build command `next build`, output `.next`).
3. Under **Environment Variables**, add the variables from the table above. Mark secrets for Production (and Preview if wanted).
4. Click **Deploy**. Watch the build logs; the build fails on type errors, so fix any it reports.
5. After deploying:
   - Set `NEXT_PUBLIC_SITE_URL` to the production URL (or your custom domain), then redeploy.
   - Test the enquiry form end to end. You should receive the email.
   - Open the chat. The header should read "AI assistant" (live) rather than "Demo mode".
   - Check `/sitemap.xml` and `/robots.txt`.
6. Optional: add a custom domain under **Settings → Domains**, and verify that domain in Resend so you can send from it.

## Accessibility and performance notes

- Semantic landmarks, a skip link, keyboard-operable menu, accordion, filters and chat (Esc closes them), visible focus rings, and ARIA states on interactive controls.
- Text colours were chosen for contrast on ivory and burgundy backgrounds.
- Mockups are drawn in HTML/CSS rather than heavy images, and fonts are self-hosted through `next/font`.
- Run Lighthouse on the deployed URL and check it after adding real images.
