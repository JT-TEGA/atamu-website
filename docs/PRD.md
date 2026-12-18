# Atamu Social Club of Nigeria website: PRD

**Status:** Draft for Tega's approval · **Version:** 1.0 · **Date:** 18 Dec 2026
**Target launch:** Thursday 8 January 2027
**Related:** `../DESIGN-DIRECTION.md` (approved), `../PLACEHOLDERS.md` (content to replace), `../design-refs/`

This is the single source of truth. When this file and anything else disagree, this file wins until Tega changes it.

---

## 1. Overview

### Problem
The Atamu Social Club of Nigeria is an Urhobo socio-cultural club, founded in Lagos in 1991 and registered as a non-profit. It has run for 35 years: Atamu Day lectures, the Urhobo dictionary, the Mariere statue at UNILAG, a ₦100m Education Endowment Fund, annual retreats, a finishing school and free medical outreach. Almost none of that is visible online. The old website is gone, the Facebook page has been dormant since 2014, and there is no published way to join. Young Urhobo professionals who would join have no way to find the club, trust it or contact it.

### Solution
A fast, mobile-first marketing website that tells the club's story with a strong cultural identity, and turns interest into action through two forms:
1. **Join**: an expression of interest that goes to the General Secretary.
2. **Partner with us**: a sponsorship or donation enquiry for the retreat, the Education Fund or the medical outreach.

The site has no logins, no payments and no database. The content lives in typed files that Tega maintains.

### Target users
- **Prospective members:** Urhobo professionals and business people in Lagos and the diaspora.
- **Partners:** companies, individuals and alumni who might sponsor programmes.
- **Existing members:** people who want to share the club with others or check the next retreat.

### Success metrics (first 90 days after launch)
| Metric | Target | Measured by |
|---|---|---|
| Join form submissions | 30+ | Resend logs + Vercel Analytics custom event `join_submitted` |
| Partner enquiries | 5+ | Vercel Analytics event `partner_submitted` |
| Visit to Join-page conversion | ≥ 3% | Vercel Analytics |
| WhatsApp button taps | Tracked | Event `whatsapp_clicked` |
| Lighthouse (mobile) | ≥ 90 Performance, ≥ 95 Accessibility, ≥ 95 SEO, 100 Best Practices | Lighthouse CI run at audit |
| Client sign-off | Approved with ≤ 2 revision rounds | Contract |

---

## 2. Personas and roles

The public site has no user accounts. "Roles" here means types of visitor plus the people who run the site.

| Persona / role | Who | What they do |
|---|---|---|
| **Prospect** ("Ejiro", 32, banker in Lekki, from Agbarho) | Proud of being Urhobo but disconnected. Wants a network that does something real. | Scrolls Home, reads the story, checks who leads it, submits Join, taps WhatsApp. |
| **Diaspora prospect** ("Oghenekaro", 41, nurse in London) | Wants to give back from abroad. | Reads What We Do, submits Join or Partner. |
| **Partner** (CSR lead or wealthy alum) | Looking for a credible community programme. | Reads programmes and impact, submits Partner. |
| **Member** | Existing member. | Shares links, checks the next retreat countdown and adds it to their calendar. |
| **Recipient (General Secretary)** | Club official. | Receives Join and Partner emails and follows up by phone or WhatsApp. No site access. |
| **Maintainer (Tega)** | Developer. | Edits content files, pushes to GitHub, and Vercel deploys. Swaps placeholders. |

---

## 3. Feature list

Priority: **P0** = launch blocker, **P1** = should ship in v1, **P2** = later.

### v1
| ID | Feature | Priority |
|---|---|---|
| F1 | Global layout: header, mobile menu, footer, smooth scroll, motion system | P0 |
| F2 | Home hero: floating card, kicker, headline, mission strip | P0 |
| F3 | Travelling coral bead (scroll-linked) | P1 |
| F4 | Programmes story cards (Home + What We Do) | P0 |
| F5 | "ATAMU / ERHUVWU" dark chapter | P1 |
| F6 | The Atamu Book: page-turn history | P0 |
| F7 | Clickable Urhoboland map | P1 |
| F8 | Next-retreat flip countdown + Add to calendar | P0 |
| F9 | Voices: split testimonial panels | P1 |
| F10 | Leadership: EXCO letter wall + founders + past presidents | P0 |
| F11 | Join form → email to Gen Sec + auto-reply + WhatsApp hand-off | P0 |
| F12 | Partner form → email to Gen Sec + auto-reply | P0 |
| F13 | Events and News: listing + article pages | P1 |
| F14 | Contact page | P0 |
| F15 | YouTube click-to-load embeds | P1 |
| F16 | Urhobo pattern bands (dividers, loader) | P1 |
| F17 | SEO: metadata, Open Graph images, sitemap, robots, JSON-LD | P0 |
| F18 | Analytics: Vercel Web Analytics + custom events | P0 |
| F19 | 404 and error pages in brand style | P0 |
| F20 | Spam protection on forms (honeypot + time trap + validation) | P0 |

### v2 (later)
| ID | Feature | Priority |
|---|---|---|
| V2-1 | Members' area (dues status, directory), which needs Supabase auth | P2 |
| V2-2 | Online dues and donations via Paystack | P2 |
| V2-3 | Event RSVP with headcount | P2 |
| V2-4 | Headless CMS so the club can edit content itself | P2 |
| V2-5 | Photo gallery per event | P2 |
| V2-6 | Urhobo/English language toggle | P2 |
| V2-7 | Newsletter sign-up | P2 |

---

## 4. User stories

- **US1** As a prospect, I want to understand in 10 seconds who Atamu is, so that I decide to keep scrolling.
- **US2** As a prospect, I want to see what the club actually does, so that I know it's more than a social gathering.
- **US3** As a prospect, I want to read the club's history, so that I trust it's established and credible.
- **US4** As a prospect, I want to see who leads the club, so that I know it's run by real, respected people.
- **US5** As a prospect, I want to submit my interest in under 2 minutes on my phone, so that someone contacts me.
- **US6** As a prospect, I want to message the club on WhatsApp right after applying, so that I get a fast human response.
- **US7** As a partner, I want to tell the club which programme I'd support, so that the right person follows up.
- **US8** As a member, I want to see when the next retreat is and add it to my calendar, so that I don't miss it.
- **US9** As any visitor, I want to see where in Urhoboland the club has worked, so that the impact feels real.
- **US10** As any visitor, I want to hear from members in their own words, so that I can picture myself in the club.
- **US11** As the General Secretary, I want each application in a clear email with all the details, so that I can follow up without logging in anywhere.
- **US12** As the maintainer, I want all content in typed files, so that I can update it quickly and the build catches mistakes.
- **US13** As a visitor with motion sensitivity, I want animations turned off when my device asks for it, so that the site is comfortable to use.
- **US14** As someone sharing a link on WhatsApp, I want a rich preview (image, title, description), so that the link looks credible.

---

## 5. Acceptance criteria

All criteria are testable. "Mobile" means a 375px wide viewport, and "desktop" means 1280px.

### F1 Global layout
- **AC1.1** Given any page, When it loads, Then a header shows the logo (linking to `/`), nav links (Our Story, What We Do, Leadership, Events, Partner, Contact) and a coral "Join Atamu" button linking to `/join`.
- **AC1.2** Given mobile, When the visitor taps the menu button, Then a full-screen menu opens with all links, focus moves into it, Esc or the close button closes it, and focus returns to the menu button.
- **AC1.3** Given any page, When the visitor scrolls down more than 80px, Then the header condenses (smaller height, solid cream background). When they scroll up, it stays visible.
- **AC1.4** Given desktop with a fine pointer, When the page loads, Then Lenis smooth scroll is active. Given a touch device, Then native scrolling is used.
- **AC1.5** Given `prefers-reduced-motion: reduce`, When any page loads, Then Lenis is off, no GSAP ScrollTrigger animations run, and all content is visible in its final position.
- **AC1.6** Given any page, When the visitor presses Tab first, Then a "Skip to content" link appears and jumps to `#main`.
- **AC1.7** Given the footer, Then it shows the logo, a one-line mission, nav links, contact details (placeholder values), YouTube and Facebook links (opening in a new tab with `rel="noopener"`), the copyright year (current year, computed) and "Registered non-profit".

### F2 Home hero
- **AC2.1** Given Home, When it loads, Then the kicker reads "ATAMU SOCIAL CLUB OF NIGERIA · ESTD 1991", the H1 reads "Unity & Progress.", and a strip shows "#01 Interaction · #02 Empowerment · #03 Advocacy".
- **AC2.2** Given Home, Then the hero has two CTAs: "Join Atamu" (→ `/join`) and "Our story" (→ `/our-story`).
- **AC2.3** Given desktop, When the hero loads, Then the headline words reveal with a stagger (≤ 1.2s in total) and the hero image subject extends past the top edge of the card.
- **AC2.4** Given mobile, Then the hero fits in the first viewport without horizontal scroll, and the H1 is at least 48px.
- **AC2.5** Given the hero image, Then it is loaded with `priority`, has descriptive alt text, and LCP is ≤ 2.5s on Lighthouse mobile.

### F3 Travelling coral bead
- **AC3.1** Given desktop or tablet (≥ 768px) and no reduced motion, When the visitor scrolls from the hero to the Join CTA, Then a single coral bead element moves between anchor points (hero → each programme card → map → Join button) using GSAP ScrollTrigger and Flip.
- **AC3.2** Given mobile or reduced motion, Then the bead renders statically in the hero and the Join CTA only.
- **AC3.3** Given the bead, Then it is `aria-hidden="true"` and never blocks clicks (`pointer-events: none`).

### F4 Programmes story cards
- **AC4.1** Given Home, Then three cards show: Annual Retreat, Finishing School, Medical Outreach. Each has an image, a coral category label, a serif title, a 1 to 2 line summary and a "Read the story" link to `/what-we-do#<slug>`.
- **AC4.2** Given `/what-we-do`, Then five programmes show: Annual Retreat, Finishing School, Medical Outreach, Education Endowment Fund and Atamu Day. Each has its own section with id `<slug>`.
- **AC4.3** Given desktop, When a visitor hovers over a card, Then the image scales to 1.04 within 400ms and the link underline animates. Given keyboard focus, Then the same visual state shows.
- **AC4.4** Given cards, When they enter the viewport, Then they stagger in (100ms apart). Given reduced motion, Then they appear instantly.
- **AC4.5** Given programme content, Then it comes from `content/programmes.ts`, and adding an entry adds a card without any other code change.

### F5 Dark chapter
- **AC5.1** Given Home, Then a full-bleed section shows "ATAMU" at the top and "ERHUVWU" at the bottom in cream Instrument Serif, scaled to the viewport width, over a dim image with ≥ 4.5:1 contrast behind the text.
- **AC5.2** Given desktop, When the section scrolls through, Then the two words drift apart (parallax ≤ 15% of viewport height).

### F6 The Atamu Book
- **AC6.1** Given `/our-story` and the Home preview, Then the book contains these chapters in order: 1991 Founding, 2000 First Atamu Day, 2001 Dictionary of the Urhobo Language, 2004 Mariere Statue, 2006 Education Endowment Fund, 2021 to 2024 Retreats and Outreach, Today. All come from `content/history.ts`.
- **AC6.2** Given desktop and no reduced motion, When the visitor scrolls through the pinned section, Then the pages turn in 3D one at a time, linked to the scroll. A progress indicator shows "Chapter n of 7".
- **AC6.3** Given the book, Then Previous and Next buttons are present and keyboard-operable, and the ← and → keys turn pages when the book has focus.
- **AC6.4** Given mobile (< 768px), Then the book shows one page at a time. Swiping left or right turns pages with a 2D flip, and the buttons still work.
- **AC6.5** Given reduced motion or no JavaScript, Then all chapters render as a vertical list of readable sections.
- **AC6.6** Given screen readers, Then each chapter is a `<section>` with its heading, and page-turn changes are announced through an `aria-live="polite"` region.
- **AC6.7** Given Home, Then a 3-spread preview with "Read the full story" links to `/our-story`.

### F7 Urhoboland map
- **AC7.1** Given Home and `/what-we-do`, Then an illustrated map shows 4 hotspots: Lagos, Abraka, Eku, Ughelli. The data comes from `content/places.ts`.
- **AC7.2** Given a hotspot, When it is clicked, tapped or activated with Enter or Space, Then a panel opens with the place name, a year range, 1 to 3 sentences on what Atamu did there, and an image. The active pin is highlighted in coral.
- **AC7.3** Given an open panel, When Esc or the close button is pressed, Then it closes and focus returns to the hotspot.
- **AC7.4** Given mobile, Then the panel opens as a bottom sheet and the map is pannable without trapping the page scroll.
- **AC7.5** Given hotspots, Then each is a `<button>` with an accessible name (for example "Abraka: Annual Retreats 2023 to 2024") and a tap target of at least 44×44px.

### F8 Next-retreat countdown
- **AC8.1** Given `content/events.ts` has an upcoming event marked `featured: true`, When Home or `/events` loads, Then a split-flap countdown shows days, hours, minutes and seconds to its start time (Africa/Lagos).
- **AC8.2** Given a running countdown, When a digit changes, Then that tile flips (≤ 300ms). Given reduced motion, Then digits change without the flip.
- **AC8.3** Given the countdown, Then "Add to calendar" downloads a valid `.ics` file (title, start, end, location, description) and also offers a Google Calendar link.
- **AC8.4** Given the event date has passed, Then the countdown is replaced by "The {n}th Retreat has happened. Next date coming soon." with a link to News.
- **AC8.5** Given there is no featured event, Then the section shows "Next retreat: date to be announced" and a "Get notified" link to `/join`.
- **AC8.6** Given server and client render, Then there is no hydration mismatch. The digits render on the client only, with a skeleton on the server.

### F9 Voices
- **AC9.1** Given Home, Then at least 2 split quote panels show: an image on one side, and on the other giant coral quote marks, the quote in uppercase Barlow Condensed with key phrases in coral, and the name and role.
- **AC9.2** Given more than one quote, Then the visitor can move between them with buttons or a swipe. They do not auto-advance.
- **AC9.3** Given quote content, Then it comes from `content/voices.ts`, and highlighted phrases are marked in the data (`highlight: string[]`), not hard-coded.

### F10 Leadership
- **AC10.1** Given `/leadership`, Then giant coral letters spell "EXCO". Each of the 8 executives sits in or over a letter: grayscale cut-out photo, or monogram if there is no photo, with name and role.
- **AC10.2** Given an executive with no photo, Then a styled monogram (initials) shows. Nothing is broken and no stock face appears.
- **AC10.3** Given mobile, Then the letter wall becomes a 2-column grid of letter tiles that still reads "E X C O" in sequence.
- **AC10.4** Given `/leadership`, Then sections list the Founders (1991), the Past Presidents in order and the Patrons. All data comes from `content/people.ts`.
- **AC10.5** Given Home, Then a teaser shows the EXCO wordmark and the President, with "Meet the leadership" linking to `/leadership`.

### F11 Join form
- **AC11.1** Given `/join`, Then the form has: First name*, Last name*, Email*, WhatsApp number*, Hometown / LGA in Urhoboland*, Profession*, City and country*, How did you hear about us (chips: Friend or member, Event, Social media, Search, Other), Referring member (optional), and Consent* ("I agree to be contacted by Atamu Social Club").
- **AC11.2** Given desktop, Then field pairs sit in two columns (first and last name, email and WhatsApp). Given mobile, Then all fields are in one column.
- **AC11.3** Given an empty required field, When the visitor submits, Then submission is blocked, each invalid field shows an inline error under it (linked by `aria-describedby`), and focus moves to the first invalid field.
- **AC11.4** Given an invalid email or phone (phone must match a Nigerian `0XXXXXXXXXX` / `+234…` pattern or international E.164), When the field loses focus, Then a specific error shows.
- **AC11.5** Given a valid form, When submitted, Then the button shows a loading state and is disabled, and the server action validates again with Zod.
- **AC11.6** Given server validation passes, Then an email is sent to `JOIN_TO_EMAIL` with all fields in a readable table, subject "New Atamu membership interest: {First} {Last} ({City})", and `reply-to` set to the applicant.
- **AC11.7** Given the notification sent, Then a branded auto-reply goes to the applicant: thank you, what happens next (placeholder process), and a WhatsApp link.
- **AC11.8** Given success, Then the form is replaced by a success state ("Migwo, {First}! We've received you.") with a "Chat with us on WhatsApp" button that opens `https://wa.me/<CLUB_WHATSAPP>` with a prefilled message, and the `join_submitted` event fires.
- **AC11.9** Given Resend fails or the network drops, Then the visitor sees "We couldn't send that. Please try again, or message us on WhatsApp", their entries are kept, and a retry is possible.
- **AC11.10** Given the auto-reply fails but the notification succeeded, Then the visitor still sees success, and the failure is logged on the server.

### F12 Partner form
- **AC12.1** Given `/partner`, Then the form has: Full name*, Organisation (optional), Email*, Phone*, Interest* (Annual Retreat, Education Endowment Fund, Medical Outreach, Other), Message* (20 to 1000 characters) and Consent*.
- **AC12.2** Given a valid submission, Then an email goes to `PARTNER_TO_EMAIL` with subject "New partnership enquiry: {Interest} ({Organisation or Name})", an auto-reply goes to the sender, a success state shows, and `partner_submitted` fires.
- **AC12.3** The validation, loading and error behaviour is the same as AC11.3 to AC11.5 and AC11.9 to AC11.10.
- **AC12.4** Given `/partner?interest=education-fund`, Then the Interest field is preselected. Programme pages link to this.

### F13 Events and News
- **AC13.1** Given `/events`, Then the featured countdown (F8) shows at the top, followed by upcoming events, then a magazine grid of past events and news, newest first, all from `content/events.ts` and `content/news/*.mdx`.
- **AC13.2** Given `/events/[slug]`, Then the article shows a title, date, location, hero image, body (MDX) and a "Back to events" link, and is statically generated.
- **AC13.3** Given an unknown slug, Then the 404 page renders with status 404.
- **AC13.4** Given there are no upcoming events, Then the upcoming list shows "No upcoming events yet. Follow us on YouTube for highlights."
- **AC13.5** Seed content: 11th Retreat (May 2023, Abraka), 12th Retreat (Jun 2024, Abraka), 2024 Eku Medical Outreach, Okuama IDP donation (2024), 2021 9th Retreat (Ughelli), plus a placeholder 13th Retreat as the featured upcoming event.

### F14 Contact
- **AC14.1** Given `/contact`, Then it shows the WhatsApp button, email (`mailto:`), phone (`tel:`), the "Meeting place: Lagos, details on request" placeholder, social links, and a short "Want to join? / Want to partner?" pair of CTAs.
- **AC14.2** Given a placeholder value, Then it comes from `content/site.ts`, so a single edit updates it across the whole site.

### F15 YouTube embeds
- **AC15.1** Given a video block, Then a poster image with a play button renders. No YouTube script or iframe loads until it is clicked.
- **AC15.2** Given a click, Then a `youtube-nocookie.com` iframe loads and autoplays, with a title attribute.

### F16 Pattern bands
- **AC16.1** Given section transitions marked in the design, Then an SVG geometric band (original Urhobo-inspired motif) renders as a divider, `aria-hidden`, and tiles seamlessly from 375 to 1920px.
- **AC16.2** Given route loading, Then `loading.tsx` shows an animated pattern band (static under reduced motion).

### F17 SEO
- **AC17.1** Given every route, Then it has a unique `<title>` ("{Page} · Atamu Social Club of Nigeria") and a meta description of 120 to 160 characters.
- **AC17.2** Given every route, Then Open Graph and Twitter cards resolve to a 1200×630 image (generated with `next/og` in brand style).
- **AC17.3** `/sitemap.xml` lists all public routes and event slugs, and `/robots.txt` allows everything and points to the sitemap.
- **AC17.4** Home includes JSON-LD for `NGO` (name, foundingDate 1991, logo, sameAs socials). Event pages include `Event` JSON-LD.
- **AC17.5** Preview deployments send `noindex`.

### F18 Analytics
- **AC18.1** Vercel Web Analytics is mounted in the root layout and only active in production.
- **AC18.2** Custom events fire: `join_submitted`, `partner_submitted`, `whatsapp_clicked` (with a `location` property), `calendar_added`, `video_played`.

### F19 404 and errors
- **AC19.1** An unknown route shows a branded 404 ("This page wandered off.") with links to Home and Join, with status 404.
- **AC19.2** A runtime error in a route shows a branded `error.tsx` with a "Try again" button that calls `reset()`. A root `global-error.tsx` exists.

### F20 Spam protection
- **AC20.1** Given a hidden honeypot field is filled, Then the server returns a fake success and sends no email.
- **AC20.2** Given a form is submitted less than 3 seconds after render (timestamp signed with HMAC), Then it is treated as spam, the same as AC20.1.
- **AC20.3** Given any input, Then the server trims it, enforces max lengths, and escapes it in the email HTML. No raw HTML injection is possible.

---

## 6. User flows

### Flow A: Prospect joins (core flow)
1. Arrives on `/` from a WhatsApp link (rich preview).
2. Hero: reads "Unity & Progress." and the mission strip.
3. Scrolls: programmes, dark chapter, Book preview, map, countdown, voices, EXCO teaser.
4. Taps "Join Atamu" (header, hero or the end of the page).
5. `/join`: a short intro on "What membership means" (placeholder) and "What happens next" in 3 steps.
6. Fills in the form, which validates inline.
7. Submits: loading, then the success state.
8. Taps "Chat with us on WhatsApp", which opens WhatsApp with a prefilled "Hello Atamu, I just applied on the website. My name is …".
9. Receives the auto-reply email. The General Secretary receives the notification.

### Flow B: Partner enquiry
1. Lands on `/what-we-do` or Home, and reads about a programme.
2. Taps "Support this programme", which goes to `/partner?interest=<slug>` with that interest preselected.
3. Fills in the form and submits: success state, auto-reply, notification.

### Flow C: Member checks the next retreat
1. Opens `/` or `/events`.
2. Sees the countdown and taps "Add to calendar", choosing .ics or Google.
3. Optionally shares the page, and the event OG image shows in WhatsApp.

### Flow D: Visitor explores the story
1. `/our-story`: the dark chapter intro, then the Book.
2. Scrolls or swipes through 7 chapters.
3. The end CTA reads "Write the next chapter with us", linking to `/join`.

### Flow E: Maintainer updates content
1. Edits `content/*.ts` or adds `content/news/<slug>.mdx`.
2. Runs `npm run check` (type check + lint) locally.
3. Pushes to `main`, and Vercel builds and deploys. A type error fails the build before anything goes live.

---

## 7. Sitemap and screens

| Route | Purpose |
|---|---|
| `/` | Story-led scroll: hero, programmes, dark chapter, Book preview, map, countdown, voices, EXCO teaser, Join CTA |
| `/our-story` | Full Atamu Book, vision and mission, core values, founders |
| `/what-we-do` | 5 programmes, each a section with a "Support this" CTA; map |
| `/leadership` | EXCO wall, founders, past presidents, patrons |
| `/events` | Countdown, upcoming events, past events and news grid |
| `/events/[slug]` | Event or news article |
| `/join` | Join form + what happens next |
| `/partner` | Partner form + why partner |
| `/contact` | Contact channels + CTAs |
| `/privacy` | Short privacy notice (what the forms collect, who receives it, NDPA 2023) |
| `not-found` | Branded 404 |
| `error` | Branded error |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image` | SEO |

Shared components: Header, MobileMenu, Footer, SectionKicker, PatternBand, StoryCard, DarkChapter, AtamuBook, UrhoboMap, FlipCountdown, AddToCalendar, VoiceSlider, ExcoWall, Monogram, Form primitives (Field, Input, Select, ChipGroup, Checkbox, SubmitButton), YouTubeLite, TravellingBead, Reveal (GSAP wrapper).

---

## 8. Design system

The full direction is in `DESIGN-DIRECTION.md`. These tokens go in `app/globals.css` as Tailwind v4 `@theme` variables.

### Colour tokens
| Token | Hex | Contrast notes |
|---|---|---|
| `--color-cream` | #FFF4EA | Page background |
| `--color-ink` | #1F1D1C | 16.5:1 on cream (body) |
| `--color-teal-950` | #0B3638 | Dark chapters; cream text on it ≈ 12:1 |
| `--color-teal-700` | #0A6F73 | Links and headings; ≈ 5.6:1 on cream (AA) |
| `--color-teal-400` | #55A6A2 | Decorative and large only (not body text) |
| `--color-sky` | #3FB5DD | Decorative accents only |
| `--color-coral-600` | #C8322A | CTAs; white text ≈ 5.2:1 (AA). Coral on cream for kickers ≥ 14px bold |
| `--color-coral-400` | #D95D59 | Decorative only |
| `--color-coral-200` | #FF8A72 | Tints and glows only |
| `--color-line` | ink @ 12% | Borders and dividers |

All pairs are checked with a contrast tool during the audit, and any that fail are darkened.

### Typography
| Role | Font | Size (mobile → desktop, `clamp`) | Line height | Tracking |
|---|---|---|---|---|
| Display XL (chapter words) | Instrument Serif | 22vw → 18vw | 0.85 | -0.02em |
| H1 | Instrument Serif | 3rem → 6.5rem | 0.95 | -0.02em |
| H2 | Instrument Serif | 2.25rem → 4rem | 1.0 | -0.01em |
| H3 | Instrument Serif | 1.5rem → 2.25rem | 1.1 | 0 |
| Body L | Manrope 400 | 1.125rem → 1.25rem | 1.6 | 0 |
| Body | Manrope 400 | 1rem | 1.65 | 0 |
| Small | Manrope 500 | 0.875rem | 1.5 | 0 |
| Kicker / label | Barlow Condensed 600, uppercase | 0.8125rem → 0.875rem | 1.2 | 0.16em |
| Quote | Barlow Condensed 600, uppercase | 1.5rem → 2.5rem | 1.15 | 0.01em |
| Countdown digits | Barlow Condensed 700 | 3rem → 6rem | 1 | 0 |

Fonts load through `next/font/google` with `display: swap`, subset to Latin, and with the weights limited to the ones listed.

### Spacing, radius and shadow
- Spacing scale (4px base): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192. Sections use 96 → 192px vertical padding (mobile → desktop).
- Container: max 1320px, side padding 20px (mobile), 40px (tablet), 64px (desktop).
- Grid: 4 columns (mobile), 8 (tablet), 12 (desktop), with a 24px gutter.
- Radius: `sm` 8px (inputs, chips), `md` 16px (cards), `lg` 28px (hero card, panels), `pill` 999px (buttons, inputs per ref 03).
- Shadows: `float` = `0 30px 60px -20px rgb(11 54 56 / 0.35)` (hero card), `card` = `0 10px 30px -12px rgb(31 29 28 / 0.18)`, `tile` (countdown) = inner shadow plus a 1px mid-line.
- Texture: a 4% opacity grain SVG overlay on dark chapters and the hero backdrop.

### Motion principles
1. **One signature move per section.** Everything else is a quiet reveal (opacity 0→1, y 24→0, 0.7s, `power3.out`, stagger 0.08 to 0.12s).
2. **Scroll is the timeline.** The big moments (Book, bead, chapter words) are scrubbed to scroll, not on timers.
3. **Durations:** micro 150 to 250ms, UI 300 to 450ms, reveals 600 to 900ms. Nothing over 1.2s apart from scrubbed scenes.
4. **Hover:** image scale 1.04, underline draw left→right, button background slide. The same states apply to `:focus-visible`.
5. **Device-aware:** the bead and 3D Book run only at ≥ 768px. When `navigator.hardwareConcurrency ≤ 4` or Save-Data is on, scrubbed scenes are reduced.
6. **Reduced motion:** everything is static and in its final state, and no content is hidden behind an animation.
7. **Clean-up:** every GSAP context is reverted on unmount (`gsap.context` / `useGSAP`), with no leaking ScrollTriggers between routes.

---

## 9. Tech stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | **Next.js, latest stable at build time (App Router) + TypeScript (strict)** | Static generation for speed and SEO, server actions for forms, and great Vercel fit. |
| Styling | **Tailwind CSS v4** | Tokens in CSS `@theme`, fast to build, small output. |
| Animation | **GSAP 3 + ScrollTrigger + Flip** (`@gsap/react`) | Needed for the scrubbed Book, travelling bead and pinned chapters. GSAP is now free for all uses. |
| Smooth scroll | **Lenis** | Smooth scrolling on desktop, synced to the ScrollTrigger ticker. |
| UI components | **React Bits** (selected pieces only, copied in) | For text reveal effects. Only copy what is used, to keep the bundle small. |
| Content | **Typed TS files + MDX** for news (`@next/mdx` or `next-mdx-remote/rsc`) | Tega maintains it and it costs nothing. Types catch content mistakes at build. |
| Validation | **Zod** | One schema shared by the client and the server action. |
| Forms | **React Hook Form** + Zod resolver | Accessible inline errors with few re-renders. |
| Email | **Resend** + **React Email** templates | Free tier covers this volume (limits checked at M5), and the templates are on-brand. Needs a verified domain. |
| Analytics | **Vercel Web Analytics** | Free, no cookies, so no consent banner. |
| Images | **next/image** (AVIF/WebP) | Automatic resizing and lazy loading. |
| Hosting | **Vercel Hobby** | Free for a non-commercial non-profit site. Preview deployments for client review. Upgrade to Pro only if needed. |
| Database / auth | **None in v1 (no Supabase)** | Nothing needs storing or logging in. Submissions live in email and Resend logs. Supabase is the planned choice for the v2 members' area. |
| Payments | **None in v1** | Paystack is planned for v2 dues and donations. |
| Quality | ESLint (next config), `tsc --noEmit`, Prettier, Playwright smoke tests for the forms and key routes, Lighthouse CI | Required by the audit. |

---

## 10. Data model

There is no database in v1, so there are **no tables and no RLS**. The "data model" is the typed content in `/content`, validated at build time with Zod.

```ts
// content/site.ts
type Site = {
  name: string; shortName: string; foundedYear: 1991;
  vision: string; mission: string; values: string[];
  contact: { email: string; phone: string; whatsapp: string; address: string | null };
  socials: { youtube: string; facebook: string };
  placeholders: string[]; // keys still using placeholder values
};

// content/programmes.ts
type Programme = {
  slug: 'annual-retreat' | 'finishing-school' | 'medical-outreach' | 'education-fund' | 'atamu-day';
  title: string; label: string; summary: string; body: string[];
  image: ImageRef; stats?: { label: string; value: string; placeholder?: boolean }[];
  partnerInterest?: PartnerInterest; featuredOnHome: boolean; order: number;
};

// content/history.ts
type Chapter = { year: string; title: string; body: string; image?: ImageRef; order: number };

// content/places.ts
type Place = { id: 'lagos' | 'abraka' | 'eku' | 'ughelli'; name: string;
  coords: { x: number; y: number }; // % position on the map artwork
  years: string; summary: string; image?: ImageRef; programmeSlugs: Programme['slug'][] };

// content/events.ts
type Event = { slug: string; title: string; kind: 'retreat' | 'outreach' | 'lecture' | 'award' | 'news';
  start: string; end?: string; // ISO with +01:00
  location: string; summary: string; image: ImageRef; featured?: boolean; placeholder?: boolean };
// content/news/<slug>.mdx: body for an Event with matching slug

// content/people.ts
type Person = { name: string; role: string; group: 'exco' | 'founder' | 'past-president' | 'patron';
  term?: string; photo?: ImageRef; order: number; placeholder?: boolean };

// content/voices.ts
type Voice = { quote: string; highlight: string[]; name: string; role: string; image?: ImageRef; placeholder?: boolean };

type ImageRef = { src: string; alt: string; width: number; height: number; placeholder?: boolean };
type PartnerInterest = 'annual-retreat' | 'education-fund' | 'medical-outreach' | 'other';
```

**Relationships:** `Place.programmeSlugs` → `Programme.slug`. `Event.slug` ↔ `news/<slug>.mdx`. `Programme.partnerInterest` → Partner form preselect.

**Uploads:** none from users. Static images live in `/public/images/...` and are optimised by next/image. `placeholder: true` flags drive a build-time report (`npm run placeholders`) that lists everything still to replace.

**Form submissions (not stored):**
```ts
JoinInput = { firstName, lastName, email, whatsapp, hometown, profession, location,
  heardFrom?: ('member'|'event'|'social'|'search'|'other')[], referrer?, consent: true,
  _hp: '' /* honeypot */, _ts: string /* signed render timestamp */ }
PartnerInput = { fullName, organisation?, email, phone, interest: PartnerInterest,
  message, consent: true, _hp: '', _ts: string }
```

---

## 11. Server actions and endpoints

| Name | Type | Input | Output | Who can call |
|---|---|---|---|---|
| `submitJoin` | Server action (`app/join/actions.ts`) | `JoinInput` (FormData) | `{ ok: true } \| { ok: false, fieldErrors?: Record<string,string>, formError?: string }` | Public (anonymous), with spam guards from F20 |
| `submitPartner` | Server action (`app/partner/actions.ts`) | `PartnerInput` | Same shape as above | Public, with spam guards |
| `GET /events/[slug]/calendar.ics` | Route handler | slug | `text/calendar` file | Public |
| `GET /opengraph-image` (per route) | `next/og` | (none) | PNG 1200×630 | Public |
| `GET /sitemap.xml`, `/robots.txt` | Metadata routes | (none) | XML / text | Public |

Server action internals: validate with Zod → check the honeypot and HMAC timestamp (`FORM_SIGNING_SECRET`) → escape input → `resend.emails.send` (notification) → `resend.emails.send` (auto-reply, failure logged and not fatal) → return the result. Nothing is stored. Secrets are only read on the server.

### Environment variables (`.env.example`)
```
RESEND_API_KEY=
EMAIL_FROM="Atamu Social Club <hello@yourdomain.org>"
JOIN_TO_EMAIL=
PARTNER_TO_EMAIL=
FORM_SIGNING_SECRET=        # random 32+ chars
NEXT_PUBLIC_SITE_URL=https://yourdomain.org
NEXT_PUBLIC_WHATSAPP_NUMBER=2347035687408   # placeholder, confirm owner
```

---

## 12. Non-functional requirements

- **Performance:** Lighthouse mobile ≥ 90 on `/`, `/join`, `/our-story`. LCP ≤ 2.5s, CLS ≤ 0.05, INP ≤ 200ms. Initial JS for the route ≤ 180KB gzipped. GSAP, the Book and the map are lazy-loaded when near the viewport. Images are AVIF/WebP with `sizes` set. Total Home weight on first view ≤ 1.2MB on mobile.
- **Accessibility:** WCAG 2.2 AA. Every interactive element is reachable and usable by keyboard, with a visible focus ring (2px teal-700 + 2px offset). Every image has alt text (decorative images use `alt=""`). Form errors are announced. Headings are in order. Colour is never the only signal. Touch targets are ≥ 44px. `lang="en"`, and Urhobo phrases are wrapped in `lang="urh"`.
- **SEO:** see F17. Static generation for every page, and canonical URLs.
- **Security:** no secrets in client bundles (only `NEXT_PUBLIC_*` values, which are not secret). All input is validated on the server. Email HTML is escaped. Security headers are set in `next.config` (CSP allowing self, Vercel insights and youtube-nocookie; `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors 'none'`). Dependencies are checked with `npm audit` at the audit stage.
- **Privacy:** forms collect only what's listed. The `/privacy` page explains who receives the data (club officers by email) and how to ask for deletion, in line with Nigeria's NDPA 2023. No tracking cookies.
- **Responsive:** tested at 375, 768, 1280 and 1920px, plus a 320px sanity check. No horizontal scroll at any width.
- **Browsers:** the last 2 versions of Chrome, Safari (iOS 16+), Firefox and Edge, plus Samsung Internet and Opera Mini (basic content only).
- **Resilience:** all content is readable with JavaScript disabled, apart from the countdown digits and the map panel.

---

## 13. Edge cases and states

| Screen / component | Loading | Empty | Error | Offline / no JS |
|---|---|---|---|---|
| Any route | `loading.tsx` pattern band | n/a | `error.tsx` with retry | Static HTML renders, nav works |
| Hero image | Blur placeholder (LQIP) | Fallback teal card with pattern | Same as empty | Image shows (no animation) |
| Programmes | Skeleton cards | "Programmes coming soon" (no cards) | n/a (static) | Static |
| Atamu Book | Static first spread until JS loads | Hidden if no chapters | Falls back to stacked list | Stacked list |
| Map | Map art + pins render; panel lazy-loads | Pins hidden, map art only | Panel shows text without image | Pins become a list of places under the map |
| Countdown | Skeleton tiles | "Date to be announced" (AC8.5) | Same as empty | Shows the event date as text |
| Voices | Static first quote | Section hidden | n/a | First quote shown |
| EXCO wall | Monograms render first | Section hidden + "Leadership update coming soon" | Missing photo → monogram | Static |
| Events list | Skeleton | AC13.4 message | n/a | Static |
| Event article | n/a | 404 | `error.tsx` | Static |
| Join / Partner form | Submit button spinner + disabled | n/a | AC11.9 message, inputs kept | `<noscript>` note: "Enable JavaScript to send, or WhatsApp us", with the WhatsApp link. On a lost connection: "You seem to be offline. Your details are still here; try again when you're back." (checked with `navigator.onLine`) |
| YouTube block | Poster image | Block hidden | Link to YouTube | Link to YouTube |

---

## 14. Build plan

Each milestone ends with a Vercel preview link and a "how to test" note.

| # | Milestone | Due (2026 to 27) | Deliverable you can test |
|---|---|---|---|
| M1 | **Foundation**: repo, Next.js + TS + Tailwind v4, tokens, fonts, Header / Mobile menu / Footer, Lenis + GSAP setup with reduced-motion handling, content schemas + seed data, `.env.example`, deploy to Vercel preview | Sun 21 Dec | Preview URL. Nav works on mobile and desktop, tokens visible on a `/styleguide` page (dev only), reduced motion is respected. |
| M2 | **Home, part 1**: hero (floating card), programme cards, dark chapter, voices, Join CTA, pattern bands, placeholder AI images | Wed 24 Dec | Home scrolls top to bottom with reveals. Check it at 375 and 1280px. |
| M3 | **Signature pieces**: Atamu Book, Urhoboland map, flip countdown + calendar, EXCO wall, travelling bead | Tue 30 Dec | Turn the book's pages (scroll, buttons, keys, swipe), click the map pins, add the retreat to your calendar, check the letter wall on mobile. |
| M4 | **Inner pages**: Our Story, What We Do, Leadership, Events + articles (MDX), Contact, Privacy, 404 and error pages | Fri 2 Jan | Every route in the sitemap loads, and there are no dead links. |
| M5 | **Forms and integrations**: Join + Partner with server actions, Zod, spam guards, Resend notification + auto-reply (React Email), WhatsApp hand-off, Vercel Analytics events, YouTube lite | Mon 5 Jan | Submit both forms. The emails arrive at your inbox, the auto-reply arrives, the errors show, and the honeypot blocks. |
| M6 | **SEO, polish, audit**: metadata, OG images, sitemap, JSON-LD, security headers, Lighthouse, a11y pass, Playwright smoke tests, `docs/AUDIT.md`, placeholder report | Wed 7 Jan | The AUDIT.md file shows every criterion as passing, with Lighthouse scores of 90+. |
| L | **Launch**: buy the domain, add it to Vercel, set up DNS, verify the domain in Resend, set the production env vars, go live | Thu 8 Jan | The live site is on the domain, and the forms send from the club's own address. |

**Dependencies on you or the client:** the domain bought by **Mon 5 Jan** (so Resend verification can happen before launch). The client's Vercel and Resend accounts (or yours, with a transfer later). The General Secretary's email and WhatsApp number before launch, or we launch with the placeholders.

---

## 15. Out of scope for v1

- Member logins, a members' directory, dues tracking (v2, Supabase)
- Online payments of dues or donations (v2, Paystack)
- Event RSVP or ticketing
- A CMS or admin dashboard (Tega edits the content files)
- Storing form submissions in a database
- Newsletter or mailing lists
- Photo galleries beyond the images in articles
- A full Urhobo translation or language toggle
- Blog comments, forums, chat
- Native app or PWA
- Writing the club's real stats, quotes or bios (placeholders until the client supplies them)
- Recovering the old website content from the Wayback Machine
