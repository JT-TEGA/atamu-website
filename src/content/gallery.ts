import { z } from "zod";
import { galleryAlbum } from "./schema";
import { img } from "./images";

/**
 * The Gallery (/gallery). One album per event or programme; newest first.
 *
 * To add photos: upload them to Cloudinary (folder atamu/gallery/<album>),
 * then add an entry to the album's `photos`:
 *   { src: "https://res.cloudinary.com/...", alt: "What the photo shows",
 *     width: 1600, height: 1067, caption: "Optional caption" }
 * width/height are the photo's real pixel size (Cloudinary shows them).
 *
 * PLACEHOLDER: every photo below is an AI placeholder until the club sends
 * real pictures (docs/PLACEHOLDERS.md).
 */
export const albums = z.array(galleryAlbum).parse([
  {
    slug: "annual-retreat",
    title: "Annual retreat",
    when: "2023 – 2024",
    place: "Abraka & Ughelli",
    photos: [
      { ...img("retreat"), caption: "Members at the annual retreat" },
      { ...img("heroWide"), caption: "Evening by the river" },
      { ...img("hero") },
      { ...img("chapter"), caption: "Coral beads and the carved stool" },
    ],
  },
  {
    slug: "medical-outreach",
    title: "Free medical outreach",
    place: "Eku",
    photos: [{ ...img("outreach"), caption: "Free health checks for the community" }],
  },
  {
    slug: "finishing-school",
    title: "Finishing school",
    photos: [{ ...img("finishing"), caption: "Young people learning digital skills" }],
  },
  {
    slug: "education-fund",
    title: "Education Endowment Fund",
    photos: [{ ...img("education"), caption: "Students supported by the fund" }],
  },
  {
    slug: "atamu-day",
    title: "Atamu Day lectures",
    place: "Lagos",
    photos: [{ ...img("lecture"), caption: "The Atamu Day lecture" }],
  },
]);
