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
