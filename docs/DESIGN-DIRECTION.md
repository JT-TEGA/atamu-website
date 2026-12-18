# Atamu website: design direction

Phase 2 output, 18 Dec 2026. This is based on Tega's 13 references in `design-refs/`, with notes in `design-refs/NOTES.md`. It feeds the PRD design system in Phase 3.

## The idea in one line
**"A magazine about a people, with a book at its heart."** The site is light and editorial, like a premium culture magazine. Full-screen dark teal "chapters" mark the big moments, and the club's story is told as a book you turn page by page.

## Colour
The colours merge the logo palette with Tega's teal-and-coral pin (ref 05). The navy from the old site is dropped, and a deep teal-green now carries the dark chapters, as in the pin.

| Token | Hex | Use |
|---|---|---|
| `cream` | #FFF4EA | Page background (warm, not white) |
| `ink` | #1F1D1C | Body text |
| `teal-950` | #0B3638 | Dark chapters, footer, hero backdrop |
| `teal-700` | #0A6F73 | Primary: links, headings on cream, focus rings |
| `teal-400` | #55A6A2 | Secondary fills, map water, illustration |
| `sky` | #3FB5DD | Tiny highlights only (from the logo ribbon) |
| `coral-600` | #C8322A | CTAs, kicker labels, highlighted words (white text passes AA) |
| `coral-400` | #D95D59 | Decorative only: quote marks, pattern bands |
| `coral-200` | #FF8A72 | Tints, hover glows (never for text) |

The rule: on any screen, coral is the only loud colour, used once or twice.

## Type
- **Display: Instrument Serif** (Google Fonts, roman and italic). It's tall, sharp and high-contrast, like refs 06 and 07. Use it huge, mix roman and italic ("Unity *&* Progress"), and let images overlap it.
- **Body and UI: Manrope.** It's clean, warm and reads well on small phones.
- **Labels, numbers and pull quotes: Barlow Condensed, uppercase and tracked**: "ESTD 1991", the countdown digits and the split quotes (ref 10).

## Home page, scroll by scroll
1. **Hero (refs 02 and 07):** a rounded "floating" card on a dark teal textured backdrop. A figure in white attire and coral beads, seen from behind, rises out of the card's top edge. The kicker reads "ATAMU SOCIAL CLUB OF NIGERIA · ESTD 1991", the headline reads **Unity & Progress.**, and a numbered strip along the bottom comes straight from the mission: #01 Interaction, #02 Empowerment, #03 Advocacy.
2. **The travelling coral bead (ref 12):** one bead leaves the hero and follows the scroll, landing in each section (programme cards, map pin, Join button). It's the thread through the whole page.
3. **What we do (ref 01):** a big serif intro, then three story cards (Annual Retreat, Finishing School, Medical Outreach). Each has a red category label, a serif title and a "READ THE STORY" link.
4. **Dark chapter, "ATAMU / ERHUVWU" (ref 06):** giant cream type at the top and bottom of a dim, warmly lit culture image. It opens into the book.
5. **The Atamu Book (ref 13):** a 3D book whose pages turn as you scroll, one spread per chapter: 1991 founding, 2000 first Atamu Day, 2001 Urhobo dictionary, 2004 Mariere statue at UNILAG, 2006 Education Fund, 2021 to 2024 retreats, and today.
6. **Where we work (ref 11):** a soft clay-style map of Urhoboland plus Lagos. Click Lagos, Abraka, Eku or Ughelli and a side panel shows what Atamu did there.
7. **Next retreat (ref 08):** a split-flap countdown that flips (days, hours, minutes, seconds), with "Add to calendar".
8. **Voices (ref 10):** split quote panels, with giant coral quote marks and key words picked out in coral.
9. **Leadership teaser (ref 04):** giant coral letters spell **EXCO**, with grayscale cut-out portraits breaking out of each letter (monogram placeholders until the photos come).
10. **Join (ref 03):** a cream card with pill inputs in two-column pairs, "how did you hear" chips and a full coral pill button. The bead lands here.

**Pattern bands (ref 09, idea only):** an original set of geometric bands drawn from Urhobo coral-bead strings and wrapper stripes. They act as section dividers and borders, and as the loading state. The Cayapa motifs in that pin are not to be copied.

## Inner pages
They reuse the same building blocks: Our Story (the full book), What We Do (a story card grid, then one dark chapter for each programme), Leadership (the full EXCO letter wall, past presidents and founders), Events and News (magazine grid plus countdown), Join, Partner with Us (same form style), Contact.

## Motion rules
- Each section gets one signature move. Everything else is a quiet stagger-in: 0.6 to 0.9s, `power3.out`.
- Lenis smooth scroll on desktop. On touch devices, scrolling stays native.
- The 3D book and the travelling bead are desktop and tablet features. On phones the book becomes swipe pages and the bead appears only in the hero and the Join section.
- With `prefers-reduced-motion`, animations are off and everything appears in place, with the book shown as stacked chapters.
- The map is an illustrated image with HTML hotspots, not WebGL, so it stays fast on Nigerian mobile data.

## Imagery
- AI-generated culture scenes: coral beads, white attire, wrappers, Delta waterways and gatherings, all shot from behind or in silhouette, with no realistic faces.
- Moody and warm, with film grain, matching refs 01 and 06.
- Every placeholder image is listed in PLACEHOLDERS.md so it can be swapped out.
