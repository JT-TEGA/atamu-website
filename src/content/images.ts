import type { ImageRef } from "./schema";

/**
 * Image registry. Every picture on the site comes from here, so swapping a
 * placeholder for a real photo is a one-line change.
 * `placeholder: true` = still an AI/generated stand-in (see docs/PLACEHOLDERS.md).
 */
const images = {
  hero: {
    src: "/images/placeholders/hero.jpg",
    alt: "A figure in white attire and coral beads, seen from behind, looking out over a Delta waterway at dusk",
    width: 1536,
    height: 2048,
    placeholder: true,
  },
  chapter: {
    src: "/images/placeholders/chapter.jpg",
    alt: "Strands of coral beads on white cloth and a carved stool in warm, low light",
    width: 2048,
    height: 1152,
    placeholder: true,
  },
  retreat: {
    src: "/images/placeholders/retreat.jpg",
    alt: "Members in white attire and coral beads gathered under a canopy at the annual retreat, seen from behind",
    width: 768,
    height: 1024,
    placeholder: true,
  },
  finishing: {
    src: "/images/placeholders/finishing.jpg",
    alt: "Young people at laptops during a finishing school session",
    width: 1536,
    height: 2048,
    placeholder: true,
  },
  outreach: {
    src: "/images/placeholders/outreach.jpg",
    alt: "A health worker fitting a blood pressure cuff at a free community outreach",
    width: 1536,
    height: 2048,
    placeholder: true,
  },
  education: {
    src: "/images/placeholders/education.jpg",
    alt: "Students in uniform walking to school along a Delta road",
    width: 1536,
    height: 2048,
    placeholder: true,
  },
  lecture: {
    src: "/images/placeholders/lecture.jpg",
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
