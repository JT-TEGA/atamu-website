import { z } from "zod";

// No runtime code generation: content is parsed in the browser too, and the
// Content Security Policy doesn't allow 'unsafe-eval'.
z.config({ jitless: true });

/**
 * Content schemas (PRD §10). Every content file is parsed with these at
 * import time, so a typo in content fails `npm run build` instead of
 * shipping a broken page.
 */

export const imageRef = z.object({
  src: z.string().min(1),
  alt: z.string(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  placeholder: z.boolean().optional(),
});
export type ImageRef = z.infer<typeof imageRef>;

export const programmeSlug = z.enum([
  "annual-retreat",
  "finishing-school",
  "medical-outreach",
  "education-fund",
  "atamu-day",
]);
export type ProgrammeSlug = z.infer<typeof programmeSlug>;

export const partnerInterest = z.enum([
  "annual-retreat",
  "education-fund",
  "medical-outreach",
  "other",
]);
export type PartnerInterest = z.infer<typeof partnerInterest>;

export const site = z.object({
  name: z.string(),
  shortName: z.string(),
  foundedYear: z.literal(1991),
  tagline: z.string(),
  vision: z.string(),
  mission: z.string(),
  aims: z.string(),
  focusAreas: z.array(z.string()).min(1),
  eligibility: z.array(z.string()).min(1),
  pillars: z.array(z.string()).length(3),
  values: z.array(z.string()),
  contact: z.object({
    email: z.string().email(),
    phoneDisplay: z.string(),
    phoneHref: z.string(),
    whatsapp: z.string().regex(/^\d{10,15}$/),
    address: z.string().nullable(),
  }),
  socials: z.object({ youtube: z.string().url(), facebook: z.string().url() }),
  placeholders: z.array(z.string()),
});
export type Site = z.infer<typeof site>;

export const programme = z.object({
  slug: programmeSlug,
  title: z.string(),
  label: z.string(),
  summary: z.string().max(160),
  body: z.array(z.string()).min(1),
  image: imageRef,
  stats: z
    .array(
      z.object({
        label: z.string(),
        value: z.string(),
        placeholder: z.boolean().optional(),
      }),
    )
    .optional(),
  partnerInterest: partnerInterest.optional(),
  featuredOnHome: z.boolean(),
  order: z.number().int(),
});
export type Programme = z.infer<typeof programme>;

export const chapter = z.object({
  year: z.string(),
  title: z.string(),
  body: z.string(),
  image: imageRef.optional(),
  order: z.number().int(),
});
export type Chapter = z.infer<typeof chapter>;

export const place = z.object({
  id: z.enum(["lagos", "abraka", "eku", "ughelli"]),
  name: z.string(),
  coords: z.object({ x: z.number().min(0).max(100), y: z.number().min(0).max(100) }),
  years: z.string(),
  summary: z.string(),
  image: imageRef.optional(),
  programmeSlugs: z.array(programmeSlug),
});
export type Place = z.infer<typeof place>;

export const event = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  kind: z.enum(["retreat", "outreach", "lecture", "award", "news"]),
  start: z.string().datetime({ offset: true }),
  end: z.string().datetime({ offset: true }).optional(),
  location: z.string(),
  summary: z.string(),
  /** Article body, one string per paragraph. */
  body: z.array(z.string()).optional(),
  source: z.object({ label: z.string(), url: z.string().url() }).optional(),
  /** Optional YouTube video (the 11-character id from the watch URL). */
  video: z.object({ youtubeId: z.string().regex(/^[\w-]{11}$/), title: z.string() }).optional(),
  image: imageRef,
  featured: z.boolean().optional(),
  placeholder: z.boolean().optional(),
});
export type AtamuEvent = z.infer<typeof event>;

export const person = z.object({
  name: z.string(),
  role: z.string(),
  /** Rank, office or profession shown under the role, e.g. "Commissioner of Police". */
  honour: z.string().optional(),
  group: z.enum(["exco", "founder", "past-president", "patron"]),
  term: z.string().optional(),
  photo: imageRef.optional(),
  order: z.number().int(),
  placeholder: z.boolean().optional(),
});
export type Person = z.infer<typeof person>;

export const galleryAlbum = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  /** e.g. "May 2023" or "2024" */
  when: z.string().optional(),
  place: z.string().optional(),
  photos: z.array(imageRef.extend({ caption: z.string().optional() })).min(1),
});
export type GalleryAlbum = z.infer<typeof galleryAlbum>;
export type GalleryPhoto = GalleryAlbum["photos"][number];

export const member = z.object({
  name: z.string(),
  title: z.string(),
  photo: imageRef.optional(),
  placeholder: z.boolean().optional(),
});
export type Member = z.infer<typeof member>;

export const voice = z.object({
  quote: z.string(),
  highlight: z.array(z.string()),
  name: z.string(),
  role: z.string(),
  image: imageRef.optional(),
  placeholder: z.boolean().optional(),
});
export type Voice = z.infer<typeof voice>;
