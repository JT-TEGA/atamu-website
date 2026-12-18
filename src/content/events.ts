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
      body: [
        "Members returned to Abraka for the club's 12th Annual Retreat, from 27 to 30 June 2024, under the theme “Positive Impact”.",
        "During the retreat the club ran a free medical outreach in Eku, paid a courtesy visit to the President General of Eku, and donated a live cow to families displaced from Okuama and sheltering at the Ewu camp.",
      ],
      source: {
        label: "Standard News, 11 July 2024",
        url: "https://standardnews.com.ng/2024/07/11/atamu-social-club-donates-live-cow-to-okuama-idps-hosts-free-medical-outreach-in-eku-during-12th-annual-retreat-focused-on-positive-impact-in-urhobo-communities/",
      },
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
      body: [
        "On 28 June 2024, as part of the 12th Annual Retreat, Atamu ran a free medical outreach for the people of Eku.",
        "Volunteers offered blood pressure, eye and blood checks, and gave out free eyeglasses and drugs.",
      ],
      source: {
        label: "Standard News, 11 July 2024",
        url: "https://standardnews.com.ng/2024/07/11/atamu-social-club-donates-live-cow-to-okuama-idps-hosts-free-medical-outreach-in-eku-during-12th-annual-retreat-focused-on-positive-impact-in-urhobo-communities/",
      },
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
      body: [
        "The 11th Annual Retreat ran from 24 to 28 May 2023 at McCarthy Beach, Abraka, under the theme “Ekpobaro 2023: Industrialising Urhobo Land Through Entertainment & Tourism”, with Prof. Sunny Awhefeada as guest speaker.",
        "The retreat also included a free medical outreach and the 7th edition of the club's finishing school, which taught website design and digital marketing to young people.",
      ],
      source: {
        label: "Standard News, 4 May 2023",
        url: "https://standardnews.com.ng/2023/05/04/atamu-social-club-elects-new-executives-and-plans-11th-annual-retreat/",
      },
      video: {
        youtubeId: "R8X-6Ejo-ow",
        title: "Atamu members singing the Urhobo anthem at the 11th Annual Retreat",
      },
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
