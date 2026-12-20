# Atamu website: placeholders to replace before launch

Running list, kept up to date through discovery and build. Tick each one when the real value is in.

## Membership
- [x] Who can join: adult, financially independent or stable (Tega, 20 Dec 2026). In `site.eligibility`, shown on /join
- [ ] How joining works (sponsor, screening, induction). Placeholder: generic "submit, we contact you, you attend a meeting"
- [ ] Registration fee and annual dues. Placeholder: "shared on contact"

## Contacts
- [ ] General Secretary email (join + partner forms go here). Placeholder: Tega's email
- [ ] Club phone / WhatsApp number. Placeholder: 07035687408 (2023 finishing-school number, owner unconfirmed)
- [ ] Office or meeting address
- [ ] Official club email / sending domain for Resend

## People and numbers
- [ ] Confirm 2023 executives are still in office (or new list)
- [ ] Executive photos: head-and-shoulders, plain background so they can be cut out (use monogram placeholders until then)
- [ ] Stats: member count, people reached by outreach, scholarships given
- [ ] 2 to 3 member quotes / testimonials

## Events
- [ ] Next (13th) retreat: date, venue, theme

## Membership and partnership process
- [ ] "What membership means" (3 points) and "What happens next" (3 steps) on /join: `src/app/join/page.tsx`
- [ ] Auto-reply "what happens next" steps for Join and Partner emails: `src/emails/AutoReply.tsx`
- [ ] Partner page programme blurbs: `src/app/partner/page.tsx`
- [ ] Membership dues / requirements (not shown on the site until confirmed)

## Media
- [ ] Hi-res original logo (working logo is an AI redraw, needs client OK)
- [ ] New AI hero image `atamu/placeholders/hero-wide` (home hero background)
- [ ] Full member list for /members (name, title, photo each): `src/content/members.ts`. Only the Executive Committee is listed for now
- [x] President: Chief Victor Avwerosuo Erivwode, Commissioner of Police (Tega, 20 Dec 2026). Rest of the Executive Committee still from Mar 2023 news, confirm
- [ ] Gallery photos and albums for /gallery: `src/content/gallery.ts` (AI placeholders now)
- [ ] Real photos to replace placeholder images (7 AI scenes now served from Cloudinary `atamu/placeholders/*`, listed in `src/content/images.ts`)
- [ ] Which YouTube videos to embed (one in use: Urhobo anthem at the 11th Retreat, R8X-6Ejo-ow, on that event page)

## Language
- [ ] Every Urhobo phrase checked by a speaker

## Domain and accounts
- [ ] New domain name (client pays; suggested atamuclub.org, availability not yet checked). Needed for Resend sending address and launch
- [ ] Client-owned accounts: domain registrar, Vercel, Resend
