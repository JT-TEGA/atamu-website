import { site as siteSchema } from "./schema";

/**
 * Club-wide facts. Edit here once and every page updates.
 * Anything listed in `placeholders` still needs a real value from the club
 * (see docs/PLACEHOLDERS.md and `npm run placeholders`).
 */
export const site = siteSchema.parse({
  name: "Atamu Social Club of Nigeria",
  shortName: "Atamu",
  foundedYear: 1991,
  tagline: "Unity & Progress",
  vision:
    "To be the leading socio-cultural organization championing unity and sustainable development of the Urhobo Nation.",
  mission:
    "We will provide a platform for the promotion of unity, growth and development of the Urhobo Nation through interaction, empowerment and advocacy.",
  // From the club (Tega, 20 Dec 2026)
  aims: "We work for the socio-cultural development of the Urhobo Nation through schemes and programmes in four areas.",
  focusAreas: [
    "Education support",
    "Medical support",
    "Human capital development",
    "Cultural book publications",
  ],
  eligibility: ["Be an adult", "Be financially independent or stable"],
  pillars: ["Interaction", "Empowerment", "Advocacy"],
  values: [
    "Integrity",
    "Discipline",
    "Innovation",
    "Commitment",
    "Succession planning",
    "Communal support",
  ],
  contact: {
    email: "hello@atamusocialclub.org",
    phoneDisplay: "0703 568 7408",
    phoneHref: "+2347035687408",
    whatsapp: "2347035687408",
    address: null,
  },
  socials: {
    youtube: "https://www.youtube.com/@AtamuSocialClubofNigeria",
    facebook: "https://www.facebook.com/AtamuSocialClub",
  },
  placeholders: [
    "contact.email: no official club email yet",
    "contact.phone / whatsapp: 2023 finishing-school number, owner unconfirmed",
    "contact.address: no meeting address yet",
  ],
});
