# Grow Local Media (GLM) — Website

Marketing website for **Grow Local Media**, a creator-led influencer marketing, UGC and regional campaign agency for Indian D2C brands and businesses.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4. All imagery is local, original and illustrative. No client logos, testimonials, performance metrics or social links have been invented.

## Quick start

Requirements: [Bun](https://bun.sh) (or npm/pnpm with the same scripts) and a current Node.js LTS release.

```sh
bun install
cp .env.example .env.local
bun run dev
```

Open `http://localhost:3000`.

| Command | Purpose |
| --- | --- |
| `bun run dev` | Start the development server on `0.0.0.0`. |
| `bun run build` | Create the production build. |
| `bun run start` | Serve the production build on port `3000`. |
| `bun run typecheck` | Run `tsc --noEmit`. |

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values for your environment. Never commit `.env.local` or real API keys.

| Variable | When it is used | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Build time (and server rendering) | Public origin of the site, without a trailing slash. Used for canonical URLs, Open Graph URLs, `sitemap.xml`, `robots.txt` and Organization schema. Set this to the live domain before building for production. Defaults to `http://localhost:3000`. |
| `RESEND_API_KEY` | Runtime, server only | API key from [Resend](https://resend.com). Leave empty to disable online email delivery. |
| `CONTACT_FROM_EMAIL` | Runtime, server only | Sender shown on enquiry emails. Use a domain you have verified in Resend, for example `Grow Local Media <hello@your-verified-domain.com>`. |
| `CONTACT_TO_EMAIL` | Runtime, server only | Inbox that receives enquiries. Defaults to `gadadas.tech@gmail.com`. |

Both `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` must be set for email delivery to be enabled. After changing them, restart the server (or redeploy).

## Official GLM logo

The supplied artwork for the official logo is not in this repository yet, so the header, mobile menu, About section and footer show a **temporary typographic wordmark**. It is a stand-in, not a redrawn logo.

To switch to the official logo:

1. Save the supplied image as `public/logo/glm-logo.png`.
2. Restart `bun run dev`, or rebuild for production with `bun run build`.

`next.config.ts` detects the file at startup and turns on `NEXT_PUBLIC_OFFICIAL_LOGO`. `src/components/ui/Logo.tsx` then shows the image unchanged at its original proportions on a transparent or light background. No code edits are needed. See `public/logo/README.md` for the same steps.

`public/og-image.png` is a typographic social card that also uses the temporary wordmark. Replace it with a branded 1200 × 630 PNG once final brand artwork is available.

## Contact form and email

The contact page (`/contact`) has a 13-field enquiry form:

Full name, brand/business name, business email, phone/WhatsApp number, product or website URL, service required, preferred package, target market, preferred language, estimated budget, campaign objective, additional requirements and consent.

Validation rules live in `src/lib/validation.ts` and are shared by the browser form and the API route.

### Request flow

- **Client** (`src/components/sections/ContactForm.tsx`): inline validation, focus moves to the first invalid field, a loading state on submit, and a success panel only after the server replies with `{ "ok": true }`.
- **Server** (`src/app/api/contact/route.ts`):
  - rejects cross-site browser requests unless the request is same-origin or matches the host allow-list;
  - silently accepts honeypot submissions so bots do not receive an error;
  - rejects submissions that arrive in under 1.5 seconds or after 24 hours;
  - applies a best-effort rate limit of 6 enquiries per IP address per 10 minutes;
  - re-validates every field;
  - returns `503 EMAIL_NOT_CONFIGURED` when Resend credentials are missing;
  - sends the enquiry through Resend's REST API (`src/lib/email.ts`) and returns success only when Resend accepts the message.
- **Fallback while email is not configured:** the form shows an honest notice and the API returns an error. The page also offers prefilled `mailto:` and WhatsApp links. The form never shows a success message for a failed or unconfigured send.
- **Delivery:** Resend sends to `CONTACT_TO_EMAIL` (or `gadadas.tech@gmail.com` by default), with `reply_to` set to the enquirer's email address and the subject `New campaign enquiry — {brand name}`.

### Before going live with email

1. Create a Resend account and verify the sending domain.
2. Set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` (on a domain verified in Resend) in your hosting provider's environment variables. Set `CONTACT_TO_EMAIL` if enquiries should go somewhere other than the default inbox.
3. Submit a test enquiry and confirm delivery and reply-to behaviour.

Resend is intentionally **not** configured in this workspace, so live delivery has not been tested. The failure path, UI validation and the success panel (with a mocked `200` response) were checked.

The rate limiter is stored in process memory. It resets on restart and is not shared across multiple server instances. For strict limits in a multi-instance deployment, move this counter to a shared store.

## What to edit

All marketing copy and structured content are kept in `src/content/`:

| File | Content |
| --- | --- |
| `site.ts` | Brand name, description, email, phone, WhatsApp link, social URLs, navigation and footer links. |
| `services.ts` | Five services, deliverables, imagery and contact-form service options. |
| `packages.ts` | Package creator mixes, descriptions, inclusions and disclaimers. |
| `creators.ts` | Creator categories, vetting criteria and profile-style cards. |
| `process.ts` | Five-step process. |
| `industries.ts` | Industry cards. |
| `videoFormats.ts` | Video format gallery. |
| `portfolio.ts` | Six sample campaign concepts and their detail pages. |
| `faqs.ts` | FAQ accordion content. |
| `regions.ts` | Regional language panels and regional services. |

Shared UI lives in `src/components/`, pages in `src/app/`, and theme tokens, fields, reveal motion and accessibility styles in `src/styles/globals.css`.

### Important content rules

- **Portfolio:** every card is illustrative and visibly labelled **“Sample Campaign Concept”**. The detail pages repeat the disclaimer. Do not add client names, results or logos unless the client has approved them.
- **Packages:** all prices read **“Request a Quote”**. GLM service fees, creator fees, content production, usage rights and paid-media budgets are described separately.
- **Social links:** `siteConfig.social` in `src/content/site.ts` is empty because official URLs were not supplied. The footer shows the platform names as non-linked labels until you add real URLs.
- **Regional coverage:** the regional section is a language-and-approach panel. It does not claim verified audience coverage in any state.
- **Brand credit:** keep **“Powered by Gadadas.Tech”** as supplied.

## Analytics hooks

No third-party analytics script is loaded. Interaction events are dispatched to two optional hooks in `src/lib/analytics.ts`:

```js
// Option 1: listen for browser events
window.addEventListener('glm:analytics', (event) => {
  // event.detail = { event: 'campaign_cta_click', location: 'header', ... }
})

// Option 2: provide a tracker before or after load
window.glmAnalytics = {
  track(event, properties) {
    // forward to your analytics tool
  },
}
```

Clicks on CTAs and contact links are marked with `data-glm-event` and captured by `AnalyticsListener`. Events include `campaign_cta_click`, `package_quote_click`, `service_explore_click`, `engine_link_click`, `portfolio_open`, `portfolio_video_click`, `faq_toggle`, `regional_language_select`, `email_click`, `phone_click`, `whatsapp_click`, `social_click`, `contact_form_submit`, `contact_form_success` and `contact_form_error`. No page-view tracking or vendor is included.

## SEO

- Per-page metadata, canonicals, Open Graph and Twitter cards come from `src/lib/seo.ts` and each page's `metadata` export.
- `src/app/sitemap.ts` lists every public page and portfolio detail page.
- `src/app/robots.ts` allows the site and blocks `/api/`.
- Organization JSON-LD in `src/app/layout.tsx` uses only supplied or built-in data: name, short name, description, slogan, email, phone, Pan-India service area, available languages and public URL. It includes no address, founding date, social profile links or parent-organization claim because those were not verified.
- The Open Graph image is `public/og-image.png` (1200 × 630).

Set `NEXT_PUBLIC_SITE_URL` to the real production domain before the production build so canonical, sitemap, robots and structured-data URLs are correct.

## Accessibility and motion

- Skip link, landmark regions, labelled form fields, visible focus styles and descriptive button labels.
- The mobile drawer moves focus to the close button, closes on `Escape` or navigation, traps `Tab` focus and restores focus to the menu trigger.
- FAQ items expose `aria-expanded` and `aria-controls`.
- `MotionController` respects `prefers-reduced-motion`; with reduced motion enabled, reveal animations are skipped and content shows immediately.
- The theme is light only.

## Project structure

```
src/
  app/                 Pages, portfolio detail route, API route, sitemap, robots, icon
  components/
    layout/            Header, MobileMenu, Footer
    sections/          Home and page sections, contact form
    system/            AnalyticsListener, MotionController
    ui/                Logo, PageHero, CtaLink, LegalPage, SocialIcon
  content/             Editable copy and structured content
  lib/                 Validation, email, SEO, analytics, utilities
  styles/              Theme and global CSS
public/
  images/              25 local WebP images (illustrative)
  logo/                Official logo drop-in location
  og-image.png         Social share card, 1200 × 630
```

## Deploying

1. Set the production environment variables: `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` and, if needed, `CONTACT_TO_EMAIL`. Set `NEXT_PUBLIC_SITE_URL` before building.
2. Run `bun run build`.
3. Run `bun run start`, or deploy the repository to any Node.js host that supports Next.js App Router.

No hosting provider, domain or deployment has been configured in this workspace. The contact API route must run on the Node.js runtime (not a static export).

## Current placeholders

- Official GLM logo — not supplied yet; the site uses the temporary typographic wordmark.
- Pan-India D2C Growth Proposal — not supplied; copy is based on the brief.
- Social profile URLs — empty in `site.ts`; footer labels are not linked.
- Resend credentials — not set; online delivery is disabled until they are added.
- Official brand social card — `public/og-image.png` currently uses the typographic card described above.
