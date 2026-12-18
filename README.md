# Atamu Social Club of Nigeria website

Marketing and recruitment site for the Atamu Social Club of Nigeria (Urhobo socio-cultural club, Lagos, founded 1991).

- **Spec:** [`docs/PRD.md`](docs/PRD.md) is the single source of truth
- **Design:** [`docs/DESIGN-DIRECTION.md`](docs/DESIGN-DIRECTION.md)
- **Content still to replace:** [`docs/PLACEHOLDERS.md`](docs/PLACEHOLDERS.md), or run `npm run placeholders`

## Stack
Next.js (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger + Flip · Lenis · Zod · Resend (M5) · Vercel

## Run locally
```bash
npm install
cp .env.example .env.local   # fill in values (forms need them from M5)
npm run dev                  # http://localhost:3000
```

## Scripts
| Command | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run check` | Type check + lint (run before every push) |
| `npm run format` | Prettier |
| `npm run placeholders` | Lists every placeholder still to replace |

## Editing content
All content lives in `src/content/` as typed files, validated with Zod at build time:

| File | Content |
|---|---|
| `site.ts` | Name, vision, mission, contacts, socials |
| `images.ts` | Every image on the site (swap placeholders here) |
| `programmes.ts` | What We Do |
| `history.ts` | The Atamu Book chapters |
| `places.ts` | Map hotspots |
| `events.ts` | Events, news and the featured countdown |
| `people.ts` | EXCO, founders, past presidents, patrons |
| `voices.ts` | Member quotes |

Edit → `npm run check` → push to `main` → Vercel deploys.

## Styleguide
`/styleguide` shows the design tokens. It is hidden in production.

## Forms and email

- Join (`/join`) and Partner (`/partner`) send two emails each through Resend: a notification to `JOIN_TO_EMAIL` / `PARTNER_TO_EMAIL` (reply-to is the applicant) and an auto-reply to the applicant. Templates are in `src/emails/`.
- **Local testing without Resend:** leave `RESEND_API_KEY` empty and run `npm run dev`. Submitted emails are printed in the terminal instead of being sent.
- **Spam guards:** a hidden honeypot field and a signed timestamp (`FORM_SIGNING_SECRET`). Bots, and anything sent less than 3 seconds after the page loads, get a fake success and no email.
- Until the club domain is verified in Resend, set `EMAIL_FROM="Atamu <onboarding@resend.dev>"`. That sender only delivers to the Resend account owner's own address, so auto-replies to applicants start working once the domain is verified.
- Analytics events (Vercel Web Analytics, production only): `join_submitted`, `partner_submitted`, `whatsapp_clicked`, `calendar_added`, `video_played`.

## Tests

- `npm run check`: type check and lint.
- `npm run build && npm run test:e2e`: Playwright smoke tests (all pages, 404s, forms, calendar, SEO files, mobile menu). First time on a machine: `npx playwright install chromium`.
- Self-audit against every PRD acceptance criterion: `docs/AUDIT.md`.

## Deploy (Vercel)

1. vercel.com → Add New → Project → import `JT-TEGA/atamu-website` (framework is detected as Next.js).
2. Settings → Environment Variables: add everything from `.env.example`. Set `NEXT_PUBLIC_SITE_URL` to the real domain and generate `FORM_SIGNING_SECRET` with `openssl rand -hex 32`.
3. Settings → Analytics: enable Web Analytics.
4. Settings → Domains: add the club domain and copy the DNS records it shows into the registrar.
5. Resend → Domains: add the same domain, add its DNS records, then set `EMAIL_FROM="Atamu Social Club <hello@<domain>>"` and redeploy.

Every push to `main` deploys to production; other branches get preview URLs (marked noindex).
