import { z } from "zod";
import { event } from "./schema";
import { img } from "./images";

/** Events and news (PRD F13). Times are Africa/Lagos (+01:00). */
export const events = z
  .array(event)
  .parse([
    {
      slug: "13th-annual-retreat",
      title: "13th Annual Retreat",
      kind: "retreat",
      start: "2027-05-27T10:00:00+01:00",
      end: "2027-05-30T14:00:00+01:00",
      location: "Urhoboland, venue to be announced",
      summary:
        "Four days of ideas, fellowship and service back home. Theme and venue to be announced.",
      image: img("retreat"),
      featured: true,
      placeholder: true,
    },
    {
      slug: "12th-annual-retreat-positive-impact",
      title: "12th Annual Retreat: Positive Impact",
      kind: "retreat",
      start: "2024-06-27T10:00:00+01:00",
      end: "2024-06-30T14:00:00+01:00",
      location: "Gordon Resort Hotel, McCarthy Beach, Abraka",
      summary:
        "A retreat built around positive impact in Urhobo communities, with a free medical outreach in Eku and support for displaced families from Okuama.",
      image: img("retreat"),
    },
    {
      slug: "eku-medical-outreach-2024",
      title: "Free medical outreach in Eku",
      kind: "outreach",
      start: "2024-06-28T09:00:00+01:00",
      location: "Eku, Delta State",
      summary:
        "Blood pressure, eye and blood checks, with free eyeglasses and drugs for the people of Eku.",
      image: img("outreach"),
    },
    {
      slug: "11th-annual-retreat-ekpobaro-2023",
      title: "11th Annual Retreat: Ekpobaro 2023",
      kind: "retreat",
      start: "2023-05-24T10:00:00+01:00",
      end: "2023-05-28T14:00:00+01:00",
      location: "Gordon Hotel & Resort, McCarthy Beach, Abraka",
      summary:
        "“Industrialising Urhobo Land Through Entertainment & Tourism”, with Prof. Sunny Awhefeada, a medical outreach and the 7th Finishing School.",
      image: img("finishing"),
    },
    {
      slug: "9th-annual-retreat-2021",
      title: "9th Annual Retreat",
      kind: "retreat",
      start: "2021-03-26T10:00:00+01:00",
      location: "Jacksonvilla Resort, Olomu, Ughelli",
      summary: "Members gathered in Ughelli for the club's 9th Annual Retreat.",
      image: img("lecture"),
    },
  ])
  .sort((a, b) => b.start.localeCompare(a.start));

export const featuredEvent = events.find((e) => e.featured);
