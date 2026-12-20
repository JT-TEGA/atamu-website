import type { ImageRef } from "./schema";

/**
 * AI-generated placeholder scenes, hosted in Cloudinary (folder atamu/placeholders).
 * Swap each `src` for a real club photo in /public/images before launch.
 * To self-host them instead: `bash scripts/fetch-placeholders.sh`.
 */
const CLD = "https://res.cloudinary.com/uptavjvr/image/upload/atamu/placeholders";

/**
 * Image registry. Every picture on the site comes from here, so swapping a
 * placeholder for a real photo is a one-line change.
 * `placeholder: true` = still an AI/generated stand-in (see docs/PLACEHOLDERS.md).
 */
const images = {
  hero: {
    src: `${CLD}/hero.jpg`,
    alt: "A figure in white attire and coral beads, seen from behind, looking out over a Delta waterway at dusk",
    width: 1536,
    height: 2048,
    placeholder: true,
  },
  heroWide: {
    src: `${CLD}/hero-wide.jpg`,
    alt: "A man in white attire and coral beads, seen from behind, looking out over a Delta river at dusk",
    width: 2048,
    height: 1152,
    placeholder: true,
  },
  chapter: {
    src: `${CLD}/chapter.jpg`,
    alt: "Strands of coral beads on white cloth and a carved stool in warm, low light",
    width: 2048,
    height: 1152,
    placeholder: true,
  },
  retreat: {
    src: `${CLD}/retreat.jpg`,
    alt: "Members in white attire and coral beads gathered under a canopy at the annual retreat, seen from behind",
    width: 768,
    height: 1024,
    placeholder: true,
  },
  finishing: {
    src: `${CLD}/finishing.jpg`,
    alt: "Young people at laptops during a finishing school session",
    width: 1536,
    height: 2048,
    placeholder: true,
  },
  outreach: {
    src: `${CLD}/outreach.jpg`,
    alt: "A health worker fitting a blood pressure cuff at a free community outreach",
    width: 1536,
    height: 2048,
    placeholder: true,
  },
  education: {
    src: `${CLD}/education.jpg`,
    alt: "Students in uniform walking to school along a Delta road",
    width: 1536,
    height: 2048,
    placeholder: true,
  },
  lecture: {
    src: `${CLD}/lecture.jpg`,
    alt: "An audience in a wood-panelled auditorium facing a lit stage",
    width: 1536,
    height: 2048,
    placeholder: true,
  },
} satisfies Record<string, ImageRef>;

export type ImageKey = keyof typeof images;

export function img(key: ImageKey): ImageRef {
  return images[key];
}

export const allImages = images;
