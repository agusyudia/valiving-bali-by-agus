# Valiving Bali — Property Agent Landing Page

A mobile-first landing page for a Bali property agent (buy, rent long-term, sell, manage). Built as a case study with Next.js (App Router), Tailwind CSS 4 and TypeScript, deployed on Cloudflare Workers.

- **Live demo:** https://valiving-bali.devagusyudi.workers.dev
- **Repository:** https://github.com/agusyudia/valiving-bali-by-agus

Listings, prices, phone number and email are **sample data**.

## Contents

1. [What the page does](#what-the-page-does)
2. [Page layout (UI walkthrough)](#page-layout-ui-walkthrough)
3. [Design system](#design-system)
4. [Design principles](#design-principles)
5. [Responsive behaviour](#responsive-behaviour)
6. [Accessibility](#accessibility)
7. [Lead form and API](#lead-form-and-api)
8. [Event tracking](#event-tracking)
9. [Technical SEO](#technical-seo)
10. [Project structure](#project-structure)
11. [Run locally](#run-locally)
12. [Environment variables](#environment-variables)
13. [Deploy to Cloudflare](#deploy-to-cloudflare)
14. [Editing content](#editing-content)
15. [Photo credits](#photo-credits)
16. [Before going to production](#before-going-to-production)

---

## What the page does

| Requirement | Where |
|---|---|
| Persuasive hero with clear CTAs | Hero: "Book a consultation" (scrolls to form) and "Chat on WhatsApp" |
| Lead form with frontend validation | `components/LeadForm.tsx` + `lib/validation.ts` |
| Simulated backend endpoint with `utm_source`, `utm_medium`, `utm_campaign` | `app/api/lead/route.ts` |
| Event tracking (GTM `dataLayer`, GA4, Meta Pixel) | `lib/tracking.ts`, `components/Analytics.tsx` |
| Technical SEO (OpenGraph, JSON-LD, semantic HTML) | `app/layout.tsx`, `app/page.tsx`, `app/opengraph-image.tsx` |

## Page layout (UI walkthrough)

Single page, top to bottom. Section ids are used by the menu and the scroll-spy.

### 1. Header
- Logo "Valiving**Bali**" (the word *Bali* in gold).
- Menu: Properties, Services, About, FAQ, Contact. There is no "Home" item; the logo goes home.
- The active section is shown with gold text and a gold underline (scroll-spy, `components/NavLinks.tsx`). Hover is gold too.
- "Consult now" pill button on the right (black, opens WhatsApp). On phones the menu is hidden and only the logo and this button remain.

### 2. Hero
- Small gold eyebrow: *Buy · Rent · Sell · Manage*.
- Headline: "Property in Bali, *clear titles, open pricing.*" The italic second line is gold.
- Two buttons: filled black **Book a consultation** and outlined **Chat on WhatsApp**.
- A large photo of a modern villa on the right (below the text on mobile).
- **Quick search pill** overlapping the bottom of the hero: *I want to* (Buy / Rent long-term), *Location*, *Property type*, and a black **Search** button.
  - Search does not filter listings. It **pre-fills the lead form** below, scrolls to it and focuses the Name field. The form then shows a "Your search: …" chip.

### 3. Perks strip
Four short trust points with line icons: clear legal titles, transparent pricing, local support, free first consultation.

### 4. Properties (`#properties`)
Three sample listing cards.
- Photo on top with a status badge (For sale / For rent) and an area badge (Canggu, Ubud, Uluwatu).
- **Spec chips on the photo** (beds, baths, land area, build area) as small icons with values.
  - Desktop: hover or keyboard focus shows a label such as "Land area: 300 m²".
  - Mobile (no hover): **tap a chip** to toggle its label. Tap outside or press Esc to close (`components/SpecIcons.tsx`).
- Below the photo only the essentials: title, tenure (Leasehold 25 yrs / Freehold), price, and a small arrow button that opens WhatsApp about that listing.
- A one-line disclaimer under the cards says the data is sample data.

### 5. Services (`#services`)
Four cards: Buy, Rent long-term, Sell / list, Manage.

### 6. About (`#about`)
Short story text next to a photo, with a row of stats.

### 7. Contact banner (`#contact`)
Full-width **black** section.
- Left: headline, short copy, and a gold **Prefer WhatsApp?** button.
- Right: the **lead form** on a white card (see [Lead form and API](#lead-form-and-api)).

### 8. FAQ (`#faq`)
Four questions in native expandable blocks, including foreign ownership options. The legal wording is general information; have it checked by a notary before using it for real.

### 9. Footer
Logo, short line, copyright and the photo credit link.

## Design system

Palette: **white, black, gold**. Nothing else. There is no green anywhere, including the WhatsApp buttons.

| Token | Hex | Used for |
|---|---|---|
| `paper` | `#ffffff` | page background, cards, inputs |
| `cream` | `#f5f5f5` | very light section backgrounds, image placeholders |
| `ink` | `#111111` | text, primary buttons, the black contact banner |
| `gold` | `#c9a24a` | backgrounds, borders, hover fills, the button on the black banner |
| `gold-deep` | `#9a7a2c` | **gold used as text** on white (the lighter gold fails contrast), active menu, eyebrow, italic headline, focus ring |

Opacity variants of `ink` (for example `ink/20` borders, `ink/60` secondary text) are used for lines and muted text.

Tokens live in `app/globals.css` (`@theme inline`) and are used as Tailwind classes (`bg-ink`, `text-gold-deep`, `border-gold`, …).

### Typography
- **Cormorant Garamond** (serif): logo, headlines, body copy. Weights 400/500/600, upright and italic. Body size is 18px (Cormorant runs small).
- **Montserrat** (sans): menu, buttons, labels, form fields, chips. Small, uppercase and letter-spaced for buttons and labels.
- Loaded with `next/font/google` (self-hosted at build, no layout shift).

### Components
| Element | Style |
|---|---|
| Primary button | black fill, light text, pill shape (header, hero); the form submit button is a square 48px black bar; hover turns gold with black text |
| Secondary button | transparent with a black outline, pill shape; hover fills black |
| WhatsApp on black banner | gold fill, black text |
| Inputs and selects | height 48px, 1px `ink/20` border, white fill, 16px horizontal padding, 14px text; same size for every field |
| Select arrow | custom chevron (`.select-field`) so it looks identical in all browsers |
| Labels | extra-small uppercase Montserrat above the field |
| Cards | rounded corners (16–24px), thin `ink/10` border, no heavy shadows, generous spacing |
| Badges and chips | small, rounded, translucent white or black over photos |
| Icons | one set of thin line icons, `components/Icon.tsx` |

## Design principles

The target look is calm, editorial real estate, not a template.

1. **Simple first.** One column of content, few elements per section, lots of white space.
2. **Three colours.** White carries the page, black carries actions and the contact banner, gold is the accent. If something needs emphasis, use gold text or a gold underline, never a new colour.
3. **Photos do the selling.** Big real-estate photos, minimal text on top of them.
4. **One idea per section.** Each section has one headline and one job.
5. **Clear action everywhere.** Book a consultation, chat on WhatsApp, or send the form; these three CTAs repeat in the header, hero and contact banner.
6. **Quiet interaction.** Gold underline and fill on hover; no bouncing or flashy animation.
7. **Short forms.** Four required fields, everything else optional.
8. **No hover-only information.** Anything shown on hover (spec chips) also works by tap and by keyboard.

## Responsive behaviour

Mobile-first, with Tailwind breakpoints.

| Width | Behaviour |
|---|---|
| < 640px | header shows logo and "Consult now" only; hero text stacks above the photo; quick search stacks into one column; listing cards one per row; form fields in one column |
| ≥ 640px (`sm`) | larger logo and chips, two-column form rows |
| ≥ 768px (`md`) | menu appears; hero becomes two columns; search becomes a single pill row |
| ≥ 1024px (`lg`) | listing cards three per row; wider spacing |

Buttons and fields are 40–56px high. The spec chips are 32px high on mobile, spaced apart, and open a label on tap.

## Accessibility

- Semantic landmarks: `header`, `nav`, `main`, `section` with headings, `footer`.
- One `h1`; sections use `h2`; cards use `h3`.
- Every form field has a visible `label`; errors are shown under the field and linked with `aria-describedby`; the success message uses `role="status"`.
- Visible gold focus ring on links, buttons, inputs and summaries.
- Photos have meaningful `alt` text.
- Gold text on white uses the darker `gold-deep` for readable contrast.
- The FAQ and the optional note use native `<details>`, which works without JavaScript.

## Lead form and API

### Fields
| Field | Required | Rule |
|---|---|---|
| Name | yes | at least 2 characters |
| WhatsApp number | yes | 8–16 digits, `+` and spaces allowed |
| Email | yes | valid email |
| I want to | yes | Buy a property / Long-term rental / Sell / list my property / Manage my property |
| Note | no | up to 1,000 characters, hidden behind "+ Add a note (optional)" |
| Area, Property type | no | hidden fields, filled by the hero quick search |
| `website` | — | hidden **honeypot**; humans leave it empty |

UTM values (`utm_source`, `utm_medium`, `utm_campaign`) are read from the URL on arrival, kept in `sessionStorage` and sent with the form.

### Validation
`lib/validation.ts` is **one validator used twice**: in the browser for instant messages and again on the server so the API cannot be bypassed. Error messages are in English.

### Endpoint
`POST /api/lead` (`app/api/lead/route.ts`)

| Status | Meaning |
|---|---|
| `201` | accepted, returns `{ ok, leadId, attribution }` |
| `400` | body is not valid JSON |
| `422` | validation failed, returns `{ ok: false, errors: { field: message } }` |
| `429` | more than 5 requests per minute from one IP |
| `200` | honeypot filled: pretends success (`leadId: "ignored"`) so bots learn nothing |

The "storage" is a masked `console.log`, and the rate limit is in memory. Both are **simulations**; see [Before going to production](#before-going-to-production).

Try it:

```bash
curl -X POST http://localhost:3000/api/lead \
  -H 'Content-Type: application/json' \
  -d '{"name":"Budi Santoso","email":"budi@example.com","phone":"+62 812 3456 7890","purpose":"buy","area":"Canggu","utm_source":"google","utm_medium":"cpc","utm_campaign":"buy_canggu"}'
```

## Event tracking

All events go through `lib/tracking.ts`: one `dataLayer.push` (for GTM and GA4) plus Meta Pixel where it applies.

| dataLayer event | Trigger | Main parameters | Meta Pixel |
|---|---|---|---|
| `cta_click` | any CTA (hero, header, listing arrow, banner, quick search) | `cta_type` (`whatsapp` / `booking`), `cta_location` | `Contact` or `InitiateCheckout` |
| `form_start` | first focus inside the lead form | `form_id` | — |
| `form_error` | submit blocked by validation | `form_id`, `fields` (comma-separated field names) | — |
| `generate_lead` | successful submit | `purpose`, `area`, `property_type`, `lead_id`, `event_id`, `utm_source`, `utm_medium`, `utm_campaign` | `Lead` (same `eventID`) |

Notes
- `generate_lead` is a GA4 recommended event; mark it as a **key event** in GA4.
- `event_id` is sent to both the dataLayer and Pixel, so a later server-side Conversions API call can deduplicate.
- Scripts load only when their ID is set (see below). With no IDs the page still pushes to `window.dataLayer`, which you can inspect in the browser console.

Quick check in the browser console after submitting the form:

```js
window.dataLayer.filter(e => e.event === 'generate_lead')
```

## Technical SEO

- `app/layout.tsx`: title, description, canonical, OpenGraph (`en_US`), Twitter card, `lang="en"`, theme colour.
- `app/opengraph-image.tsx`: generated 1200×630 share image.
- `app/robots.ts` and `app/sitemap.ts`.
- `app/page.tsx`: JSON-LD `@graph` with `RealEstateAgent`, `WebSite` and `FAQPage`.
- Semantic HTML, a single `h1`, descriptive `alt` text, fast static page (photos lazy-loaded below the fold).

`NEXT_PUBLIC_SITE_URL` drives the canonical URL, OpenGraph URLs, sitemap and robots. Set it to the real address before deploying.

## Project structure

```
app/
  layout.tsx            fonts, metadata, <Analytics />
  page.tsx              all sections + JSON-LD
  globals.css           colour and font tokens, select styling
  api/lead/route.ts     simulated lead endpoint
  opengraph-image.tsx   share image
  robots.ts, sitemap.ts
components/
  LeadForm.tsx          form, validation UI, tracking, success state
  HeroSearch.tsx        quick search pill (pre-fills the form)
  SpecIcons.tsx         listing chips with hover / tap labels
  NavLinks.tsx          menu with scroll-spy
  CtaLink.tsx           CTA link that tracks clicks
  Analytics.tsx         GTM / GA4 / Meta Pixel loader
  Photo.tsx             <img> wrapper for /public/images
  Icon.tsx              line icons
lib/
  site.ts               name, URL, WhatsApp number, email
  options.ts            purposes, areas, property types, budgets
  validation.ts         shared validator
  tracking.ts           dataLayer, Pixel, UTM storage
public/images/          photos
wrangler.jsonc          Cloudflare Worker config
open-next.config.ts     OpenNext adapter config
```

## Run locally

Requires Node 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. To test with tracking IDs, copy `.env.example` to `.env.local` and fill the values.

Production check:

```bash
npm run build
npm run lint
```

## Environment variables

`NEXT_PUBLIC_*` values are inlined **at build time**, so set them before building or deploying.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | public address, used for canonical, OpenGraph, sitemap |
| `NEXT_PUBLIC_WA_NUMBER` | WhatsApp number, digits only with country code |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager container (`GTM-XXXXXXX`) |
| `NEXT_PUBLIC_GA4_ID` | GA4 measurement ID; used only when GTM is empty |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel ID |

## Deploy to Cloudflare

The app runs on Cloudflare Workers through the OpenNext adapter (`@opennextjs/cloudflare`).

One-time login:

```bash
npx wrangler login
```

Deploy (run inside the project folder, with the site URL exported in the same shell):

```bash
export NEXT_PUBLIC_SITE_URL=https://valiving-bali.devagusyudi.workers.dev
npm run deploy
```

Preview locally in the Workers runtime:

```bash
npm run preview
```

Stop the preview before you deploy or build again. A running preview watches `.open-next` and breaks the next build.

If a deploy fails with "assets directory does not exist", run the two steps separately:

```bash
npx opennextjs-cloudflare build
npx opennextjs-cloudflare deploy
```

The Worker is named `valiving-bali` (see `wrangler.jsonc`). To use a custom domain, add it in Cloudflare under Workers & Pages → your Worker → Settings → Domains, then rebuild with the new `NEXT_PUBLIC_SITE_URL`.

Cloudflare Workers has no filesystem at runtime, so images are referenced directly from `public/images` and not checked with `fs`.

## Editing content

| To change | Edit |
|---|---|
| Brand name, WhatsApp number, email | `lib/site.ts` (and `NEXT_PUBLIC_WA_NUMBER`) |
| Areas, property types, purposes | `lib/options.ts` (the validator and both forms follow automatically) |
| Listings | the `listings` data in `app/page.tsx` |
| Photos | replace files in `public/images/` keeping the same names (about 1400px wide, JPG) |
| Colours | tokens at the top of `app/globals.css` |
| Fonts | `app/layout.tsx` |
| FAQ and JSON-LD | `app/page.tsx` (keep the FAQ text and the `FAQPage` schema in sync) |

## Photo credits

Photos are from [Pexels](https://www.pexels.com) under the Pexels licence: hero (35361403), Canggu villa (41389808), Ubud rice-field land (8332320), Uluwatu villa (41389907), about (40808312). Confirm the licence and credit requirements before commercial use.

## Before going to production

- Replace the sample WhatsApp number, email, listings and prices with real ones.
- Store leads: connect `app/api/lead/route.ts` to a database, CRM or email service, and add a durable rate limit (for example Cloudflare KV or Turnstile). The current version only logs and keeps counters in memory.
- Add the GTM / GA4 / Meta Pixel IDs, and verify events in GTM Preview, GA4 DebugView and Meta Pixel Helper.
- Have the FAQ legal text reviewed by a notary or lawyer.
- Add a privacy policy and a cookie notice if you load tracking scripts.
- Set `NEXT_PUBLIC_SITE_URL` to the final domain.
