import { z } from "zod";
import { programme } from "./schema";
import { img } from "./images";

/** What the club does (PRD F4). Add an entry here to add a card + section. */
export const programmes = z
  .array(programme)
  .parse([
    {
      slug: "annual-retreat",
      title: "The Annual Retreat",
      label: "Gathering",
      summary:
        "Four days in Urhoboland each year: ideas, fellowship and service to the communities we come from.",
      body: [
        "Every year, members leave Lagos and return home. The retreat mixes a keynote lecture on the future of Urhoboland with fellowship, planning and service to the host community.",
        "Recent retreats have been held at Abraka and Ughelli, with themes from industrialising Urhoboland through tourism to simply making a positive impact.",
      ],
      image: img("retreat"),
      stats: [{ label: "Retreats held", value: "12" }],
      partnerInterest: "annual-retreat",
      featuredOnHome: true,
      order: 1,
    },
    {
      slug: "finishing-school",
      title: "The Finishing School",
      label: "Empowerment",
      summary:
        "Practical skills for young Urhobo people, from digital marketing to website design, taught by members.",
      body: [
        "The finishing school gives young people in Urhoboland the skills that open doors: digital marketing, website design, presentation and career readiness.",
        "Members teach the sessions themselves. Seven editions have run so far.",
      ],
      image: img("finishing"),
      stats: [{ label: "Editions", value: "7" }],
      featuredOnHome: true,
      order: 2,
    },
    {
      slug: "medical-outreach",
      title: "Free Medical Outreach",
      label: "Service",
      summary: "Free health checks, eyeglasses and drugs for communities across Urhoboland.",
      body: [
        "During each retreat, the club runs a free medical outreach in a host community: blood pressure, eye and blood checks, free eyeglasses and medication.",
        "In 2024 the outreach served the people of Eku. The club also donated to displaced families from Okuama.",
      ],
      image: img("outreach"),
      partnerInterest: "medical-outreach",
      featuredOnHome: true,
      order: 3,
    },
    {
      slug: "education-fund",
      title: "Education Endowment Fund",
      label: "Legacy",
      summary: "A ₦100 million fund, launched in 2006, to keep Urhobo students in school.",
      body: [
        "Launched at the club's 15th anniversary, the Atamu Education Endowment Fund supports the education of Urhobo young people.",
        "The fund was seeded by the club and is overseen by an independent board of distinguished Urhobo sons and daughters.",
      ],
      image: img("education"),
      stats: [{ label: "Fund target", value: "₦100m" }],
      partnerInterest: "education-fund",
      featuredOnHome: false,
      order: 4,
    },
    {
      slug: "atamu-day",
      title: "Atamu Day",
      label: "Ideas",
      summary:
        "Our lecture series on the questions that matter to the Urhobo Nation, held since 2000.",
      body: [
        "Atamu Day began in 2000 with an inaugural lecture themed “Atamu r'Urhobo”. It brings scholars and leaders together to talk about the culture, language and development of the Urhobo Nation.",
      ],
      image: img("lecture"),
      featuredOnHome: false,
      order: 5,
    },
  ])
  .sort((a, b) => a.order - b.order);

export const homeProgrammes = programmes.filter((p) => p.featuredOnHome);
