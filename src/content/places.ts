import { z } from "zod";
import { place } from "./schema";

/** Map hotspots (PRD F7). coords are % positions on the map artwork. */
export const places = z.array(place).parse([
  {
    id: "lagos",
    name: "Lagos",
    coords: { x: 18, y: 30 },
    years: "1991 – today",
    summary:
      "Home base. Where the club was founded, where members meet, and where Atamu Day lectures and award nights are held.",
    programmeSlugs: ["atamu-day", "education-fund"],
  },
  {
    id: "abraka",
    name: "Abraka",
    coords: { x: 62, y: 38 },
    years: "2023 – 2024",
    summary:
      "The 11th and 12th Annual Retreats at McCarthy Beach, with the finishing school for young people in 2023.",
    programmeSlugs: ["annual-retreat", "finishing-school"],
  },
  {
    id: "eku",
    name: "Eku",
    coords: { x: 70, y: 52 },
    years: "2024",
    summary:
      "Free medical outreach: blood pressure, eye and blood checks, with free eyeglasses and drugs for the community.",
    programmeSlugs: ["medical-outreach"],
  },
  {
    id: "ughelli",
    name: "Ughelli",
    coords: { x: 56, y: 64 },
    years: "2021",
    summary: "The 9th Annual Retreat at Olomu, and an edition of the club's finishing school.",
    programmeSlugs: ["annual-retreat", "finishing-school"],
  },
]);
