# Atamu website: self-audit (Phase 5)

**Date:** 18 Dec 2026 · **Commit audited:** see `git log` (M6 + audit fixes) · **Auditor:** Claude

## How this was checked

- `npm run check` (TypeScript + ESLint): **0 errors, 0 warnings**.
- `npm run build`: **compiles with no errors**; every page is static or partially prerendered.
- `npm run test:e2e` (Playwright, desktop 1280 + mobile 375): **31 passed, 1 skipped** (mobile-only test on desktop).
- A scripted browser audit (Playwright on the production build) collected the evidence quoted below for each criterion.
- Lighthouse 12 (mobile, simulated slow 4G) on `/`, `/join`, `/our-story` and the other main pages.
- `npm audit`: **0 vulnerabilities**.

**Sandbox caveat:** the build machine can't reach `res.cloudinary.com` or YouTube. Placeholder images show as broken in these tests, so the image-related console errors and the LCP numbers below are pessimistic. Re-run Lighthouse on the first Vercel preview (see Gaps).

Legend: ✅ pass · ⚠️ pass with a note or partial · ❌ fail

## Acceptance criteria

### F1 Global layout

| AC  | Result | Evidence                                                                                                                 |
| --- | ------ | ------------------------------------------------------------------------------------------------------------------------ |
| 1.1 | ✅     | Header nav = Our Story, What We Do, Leadership, Events, Partner, Contact; coral "Join Atamu" → `/join`; logo → `/`.      |
| 1.2 | ✅     | Test "mobile menu opens and closes with Escape": dialog opens, Esc closes, focus returns to the menu button.             |
| 1.3 | ✅     | Header 80px → 64px after scrolling 400px, cream background at 95%; still at top 0 when scrolling back up.                |
| 1.4 | ✅     | `window.__lenis` exists on desktop, absent on an iPhone (touch) profile.                                                 |
| 1.5 | ✅     | With reduced motion: Lenis off, no `js-motion` class, 0 hidden reveal elements, bead stays static.                       |
| 1.6 | ✅     | First Tab focuses "Skip to content" (`#main`), shown fixed on screen.                                                    |
| 1.7 | ✅     | Footer has current year, "Registered non-profit", mission, nav, contact; all external links `rel="noopener noreferrer"`. |

### F2 Home hero

| AC  | Result | Evidence                                                                                                                                                                  |
| --- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.1 | ✅     | Kicker "Atamu Social Club of Nigeria · Estd 1991" (uppercase via CSS), H1 "Unity & Progress.", strip #01 Interaction / #02 Empowerment / #03 Advocacy.                    |
| 2.2 | ✅     | Hero CTAs `/join` and `/our-story`.                                                                                                                                       |
| 2.3 | ✅     | Words stagger in with CSS (last word ends ≈1.3s after load incl. 0.3s start delay; ≤1.2s of motion). Photo top 128px vs card top 192px: the photo breaks out of the card. |
| 2.4 | ✅     | At 375×812: H1 48.1px; hero card ends at 738px (inside the first screen); no sideways scroll. Fixed during the audit (card used to end at 966px).                         |
| 2.5 | ⚠️     | Hero image has `preload` + `fetchpriority="high"` and descriptive alt. LCP measured 3.4 to 3.6s here, over the 2.5s target; see Performance.                              |

### F3 Travelling bead

| AC  | Result | Evidence                                                                                                                                         |
| --- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| 3.1 | ✅     | At 1280px the page gets `bead-travel` and the bead follows anchors hero → 3 programme cards → map → Join (ScrollTrigger + Flip), verified in M3. |
| 3.2 | ✅     | At 375px and with reduced motion, `bead-travel` is off; static beads show in hero and Join CTA.                                                  |
| 3.3 | ✅     | All bead elements `aria-hidden="true"` and `pointer-events: none`.                                                                               |

### F4 Programme cards

| AC  | Result | Evidence                                                                                                                        |
| --- | ------ | ------------------------------------------------------------------------------------------------------------------------------- |
| 4.1 | ✅     | Cards link to `/what-we-do#annual-retreat`, `#finishing-school`, `#medical-outreach`; image, coral label, serif title, summary. |
| 4.2 | ✅     | `/what-we-do` section ids: annual-retreat, finishing-school, medical-outreach, education-fund, atamu-day.                       |
| 4.3 | ✅     | On hover the card image `scale` = 1.04 (500ms); underline animates; same state on `:focus-within`.                              |
| 4.4 | ✅     | Cards are in `<Reveal>` (0.1s stagger); instant with reduced motion.                                                            |
| 4.5 | ✅     | Cards map over `homeProgrammes` from `content/programmes.ts`.                                                                   |

### F5 Dark chapter

| AC  | Result | Evidence                                                           |
| --- | ------ | ------------------------------------------------------------------ |
| 5.1 | ✅     | "ATAMU" / "ERHUVWU" in cream Instrument Serif over a dimmed image. |
| 5.2 | ✅     | GSAP scrub moves the words apart (≤15% of viewport), desktop only. |

### F6 The Atamu Book

| AC  | Result | Evidence                                                                                                               |
| --- | ------ | ---------------------------------------------------------------------------------------------------------------------- |
| 6.1 | ✅     | 7 chapters 1991 → Today from `content/history.ts`.                                                                     |
| 6.2 | ✅     | Pinned scroll turns 3D leaves; live region read "Chapter 2 of 7" after one turn.                                       |
| 6.3 | ✅     | "Previous page"/"Next page" buttons; → key turned the page.                                                            |
| 6.4 | ✅     | At 375px: Next button and a swipe each turned a page (Chapter 1 → 2 → 3).                                              |
| 6.5 | ✅     | Reduced motion: all 7 chapters shown as a list. No JS: server renders the list.                                        |
| 6.6 | ✅     | Each chapter is a `<section>` with a heading (visually hidden full text in scroll mode); `aria-live="polite"` counter. |
| 6.7 | ✅     | Home preview with "Read the full story →" to `/our-story`.                                                             |

### F7 Map

| AC  | Result | Evidence                                                                                                                         |
| --- | ------ | -------------------------------------------------------------------------------------------------------------------------------- |
| 7.1 | ✅     | 4 pins: Lagos, Abraka, Eku, Ughelli, from `content/places.ts`.                                                                   |
| 7.2 | ✅     | Clicking Abraka opened the panel: years, name, text, image.                                                                      |
| 7.3 | ✅     | Esc closed it and focus returned to the Abraka pin.                                                                              |
| 7.4 | ✅     | Bottom sheet on mobile (M3 screenshots).                                                                                         |
| 7.5 | ✅     | `<button>`s with names like "Abraka: The Annual Retreat, The Finishing School, 2023 – 2024"; all 44px tall and 74 to 100px wide. |

### F8 Countdown

| AC  | Result | Evidence                                                                                                         |
| --- | ------ | ---------------------------------------------------------------------------------------------------------------- |
| 8.1 | ✅     | Days/Hours/Minutes/Seconds tiles to the featured 13th Retreat.                                                   |
| 8.2 | ✅     | Flip animation now 280ms (was 450ms, fixed in audit); reduced motion disables it.                                |
| 8.3 | ✅     | `.ics` returns 200 `text/calendar` with VEVENT (test); Google Calendar link present.                             |
| 8.4 | ✅     | Code path "The {title} has happened. Next date coming soon." + News link.                                        |
| 8.5 | ✅     | Code path "Next retreat: date to be announced." + "Get notified" → `/join`.                                      |
| 8.6 | ✅     | Clock is `useSyncExternalStore` returning null on the server (skeleton); no hydration warnings in console tests. |

### F9 Voices

| AC  | Result | Evidence                                             |
| --- | ------ | ---------------------------------------------------- |
| 9.1 | ✅     | 2 split quote panels (placeholders).                 |
| 9.2 | ✅     | Previous/Next buttons + swipe, no auto-advance.      |
| 9.3 | ✅     | From `content/voices.ts` with `highlight: string[]`. |

### F10 Leadership

| AC   | Result | Evidence                                                                          |
| ---- | ------ | --------------------------------------------------------------------------------- |
| 10.1 | ✅     | Coral "EXCO" letters with 8 executives (monograms).                               |
| 10.2 | ✅     | `initials()` monograms; no stock faces.                                           |
| 10.3 | ✅     | At 375px the wall is a 2-column grid of letter tiles reading E, X, C, O.          |
| 10.4 | ✅     | Sections "Founders, 1991", "Past presidents", "Patrons" from `content/people.ts`. |
| 10.5 | ✅     | Home teaser with "Meet the leadership →".                                         |

### F11 Join form

| AC    | Result | Evidence                                                                                                                                                |
| ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 11.1  | ✅     | All listed fields, chips for "How did you hear", consent box.                                                                                           |
| 11.2  | ✅     | Two-column pairs on desktop, one column on mobile.                                                                                                      |
| 11.3  | ✅     | Empty submit: 8 fields flagged, each error linked by `aria-describedby`, focus on First name.                                                           |
| 11.4  | ✅     | On blur: "That email doesn't look right…" and the Nigerian/international phone message.                                                                 |
| 11.5  | ✅     | Button shows spinner "Sending…" and is disabled; server re-validates with the same Zod schema.                                                          |
| 11.6  | ✅     | Notification to `JOIN_TO_EMAIL`, subject "New Atamu membership interest: Ejiro Okoro (Lekki, Nigeria)", reply-to = applicant, readable table (dev log). |
| 11.7  | ✅     | Branded auto-reply with next steps (placeholder) and WhatsApp button.                                                                                   |
| 11.8  | ✅     | Success "Migwo, Ejiro! We've received you." + WhatsApp button with prefilled text; `join_submitted` tracked.                                            |
| 11.9  | ✅     | With no Resend key in production, and offline: error banner shown, answers kept.                                                                        |
| 11.10 | ✅     | Auto-reply failure is logged and the visitor still sees success (code path in `lib/forms/handle.ts`).                                                   |

### F12 Partner form

| AC   | Result | Evidence                                                                                                              |
| ---- | ------ | --------------------------------------------------------------------------------------------------------------------- |
| 12.1 | ✅     | Fields incl. interest chips and 20 to 1000 character message with counter.                                            |
| 12.2 | ✅     | Notification subject "New partnership enquiry: {Interest} ({Org or Name})", auto-reply, success, `partner_submitted`. |
| 12.3 | ✅     | Shares the Join pipeline.                                                                                             |
| 12.4 | ✅     | `/partner?interest=education-fund` preselects (test); What We Do links use it.                                        |

### F13 Events and News

| AC   | Result | Evidence                                                                                                                                                                                         |
| ---- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 13.1 | ⚠️     | Countdown, upcoming, then past grid newest first. Content lives in `content/events.ts` (`body: string[]`), **not MDX files**: simpler for Tega to edit and no MDX tooling. Deliberate deviation. |
| 13.2 | ⚠️     | Title, date, location, hero image, body, back link; statically generated. Body is plain paragraphs (see 13.1), not MDX.                                                                          |
| 13.3 | ✅     | `/events/nope` → 404 with the branded page (test).                                                                                                                                               |
| 13.4 | ✅     | Message reads "No other upcoming events yet. Follow us on YouTube for highlights." ("other" because the featured one sits above).                                                                |
| 13.5 | ✅     | 13th (placeholder), 12th, Eku outreach + Okuama donation (in the 12th retreat article), 11th, 9th.                                                                                               |

### F14 Contact

| AC   | Result | Evidence                                                                                      |
| ---- | ------ | --------------------------------------------------------------------------------------------- |
| 14.1 | ✅     | WhatsApp, `tel:`, `mailto:`, meeting-place placeholder, YouTube, Facebook, Join/Partner CTAs. |
| 14.2 | ✅     | All values from `content/site.ts`.                                                            |

### F15 YouTube

| AC   | Result | Evidence                                                                                               |
| ---- | ------ | ------------------------------------------------------------------------------------------------------ |
| 15.1 | ✅     | 0 YouTube requests and 0 iframes before the click (our own poster image).                              |
| 15.2 | ✅     | After click: `youtube-nocookie.com/embed/R8X-6Ejo-ow?autoplay=1` with a title; `video_played` tracked. |

### F16 Pattern bands

| AC   | Result          | Evidence                                                                                                                                                                                                   |
| ---- | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 16.1 | ✅              | Original coral-bead SVG band, `aria-hidden`, tiles 320 to 1920px.                                                                                                                                          |
| 16.2 | ❌ (deliberate) | `loading.tsx` was removed. With Cache Components it made unknown event pages stream a 200 before the 404. Pages are static and load instantly, so the loading band isn't needed. Accepting this deviation. |

### F17 SEO

| AC   | Result | Evidence                                                                                                                  |
| ---- | ------ | ------------------------------------------------------------------------------------------------------------------------- |
| 17.1 | ✅     | Every route: unique "{Page} · Atamu Social Club of Nigeria" title, description 120 to 160 characters (asserted in tests). |
| 17.2 | ✅     | `next/og` 1200×630 brand card for every page; per-event cards with title, date and venue.                                 |
| 17.3 | ✅     | `/sitemap.xml` lists 9 pages + 5 events; `/robots.txt` allows all (except `/styleguide`) and links the sitemap.           |
| 17.4 | ✅     | NGO JSON-LD on Home (foundingDate 1991, logo, sameAs); Event JSON-LD on event pages.                                      |
| 17.5 | ✅     | `robots: noindex` when `VERCEL_ENV` isn't production. Canonical URLs added.                                               |

### F18 Analytics

| AC   | Result | Evidence                                                                                                                                           |
| ---- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 18.1 | ✅     | `<Analytics />` only when `VERCEL_ENV === "production"`.                                                                                           |
| 18.2 | ✅     | `join_submitted`, `partner_submitted`, `whatsapp_clicked {location}` (one listener for every wa.me link), `calendar_added {type}`, `video_played`. |

### F19 and F20

| AC   | Result | Evidence                                                                                                                            |
| ---- | ------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| 19.1 | ✅     | `/nope` → 404 "This page wandered off." with Home and Join links.                                                                   |
| 19.2 | ✅     | `error.tsx` with "Try again" → `reset()`, plus `global-error.tsx`.                                                                  |
| 20.1 | ✅     | Filled honeypot → fake success, server log "spam blocked (honeypot)", no email.                                                     |
| 20.2 | ✅     | Submit under 3s → fake success, log "spam blocked (too-fast)". HMAC-signed timestamp.                                               |
| 20.3 | ✅     | Zod trims and caps lengths; `<b>x</b>` in a name arrived as text in the email (React escapes it); subjects stripped of line breaks. |

## Non-functional checks

**Accessibility: ✅**

- Lighthouse accessibility is 100 on every main page.
- Fixed during the audit:
  - logo link name
  - heading order on Our Story
  - a fieldset ARIA attribute
  - kicker contrast on Contact
- Focus rings show everywhere, and touch targets are at least 44px.
- Urhobo phrases are wrapped in `lang="urh"`.

**Responsive: ✅** No sideways scroll at 320, 375, 768, 1280 or 1920px on any route. Screens were reviewed at each width.

**Security: ✅**

- Headers: CSP, X-Content-Type-Options, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy, HSTS and `frame-ancestors 'none'`.
- No CSP violations are left. Zod's eval probe is turned off with `jitless`.
- Secrets are read only on the server, and `npm audit` reports 0 issues.

**Privacy: ✅** `/privacy` covers NDPA 2023. The site sets no cookies, and Vercel Analytics is cookieless.

**Resilience: ⚠️**

- All content reads with JavaScript off. The book falls back to a list and the map to a list of places.
- The forms need JavaScript, because their spam token streams in. With JS off they show the planned "Enable JavaScript… or WhatsApp us" note, as the PRD's state table allows.

**Performance: ❌ (partly)**

| Page         | Perf | A11y | Best practices | SEO | LCP  | CLS | TBT   |
| ------------ | ---- | ---- | -------------- | --- | ---- | --- | ----- |
| `/`          | 86   | 100  | 96*            | 100 | 3.6s | 0   | 240ms |
| `/join`      | 86   | 100  | 100            | 100 | 3.6s | 0   | 240ms |
| `/our-story` | 91   | 100  | 96*            | 100 | 3.4s | 0   | 90ms  |

\*Best practices loses points only for the Cloudinary images blocked in this sandbox.

- **Target:** performance ≥ 90 and LCP ≤ 2.5s. Runs vary between 81 and 96.
- **Fixed during the audit:**
  - Above-the-fold entrances are now pure CSS, which took LCP from 4.5s to about 3.5s.
  - Manrope is a single variable font file.
  - Zod is out of every page except the two forms.
- **What's left:**
  - Most of the delay is the brand display font swapping in on a slow connection.
  - Initial JavaScript is about 250KB gzipped against the PRD's 180KB budget. Next.js and React alone are about 155KB; GSAP adds 52KB.

## Gaps and open items

1. **Performance budget (❌).** Re-measure on the Vercel preview with real images. If it's still under 90, the next step is to load GSAP only when an animated section comes into view (saves ~50KB on first load). The other lever is `font-display: optional` for the display font, which trades a brand-font flash on first visit for speed. My recommendation is to try lazy GSAP first.
2. **Deliberate deviations:** events use typed paragraphs instead of MDX (13.1/13.2), and there's no `loading.tsx` (16.2).
3. **Content placeholders:** 21+ items tracked in `docs/PLACEHOLDERS.md`. These include execs, photos, contacts, the membership process, the next retreat and the hi-res logo.
4. **Launch dependencies:**
   - Buy the domain (needed by 5 Jan).
   - Verify it in Resend; until then, auto-replies only reach the Resend account owner.
   - Set the env vars in Vercel and connect the GitHub repo.
5. **Images:** the 7 AI placeholders have not been reviewed by the client yet.

## Changes after review (20 Dec 2026)

- Home hero redesigned: full-bleed photo card (new AI placeholder `hero-wide`) with a split "Unity & / Progress." headline.
- AC3.2 changed at the client's request: phones now get the travelling bead and the page-turning book (single-page on phones, two-page spread on tablet/desktop). Reduced motion still gets the static list.
- Book scroll is now one screen of scrolling per page and snaps to whole pages.
- Mobile menu is portalled to `<body>` so it opens full-screen at any scroll position.
- "ATAMU / ERHUVWU" chapter fits one screen on phone and desktop.
- Added club aims, four focus areas (Our Story, What We Do) and join eligibility (adult, financially independent or stable).
