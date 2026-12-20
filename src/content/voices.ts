import { z } from "zod";
import { voice } from "./schema";

/**
 * Member testimonials (PRD F9). ALL PLACEHOLDERS: written to show the layout.
 * Replace with real, approved quotes from members and set placeholder: false.
 * The home page hides this section while every quote is a placeholder.
 */
export const voices = z.array(voice).parse([
  {
    quote:
      "I came to Lagos for work and lost touch with home. Atamu gave me back my people, and a way to do something for Urhoboland.",
    highlight: ["gave me back my people", "Urhoboland"],
    name: "Member name",
    role: "Member since 20XX · Profession",
    placeholder: true,
  },
  {
    quote:
      "We don't just meet and eat. We teach, we treat the sick, we fund school fees. That is why I stay.",
    highlight: ["we teach", "we treat the sick", "we fund school fees"],
    name: "Member name",
    role: "Member since 20XX · Profession",
    placeholder: true,
  },
]);
