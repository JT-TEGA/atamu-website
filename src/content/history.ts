import { z } from "zod";
import { chapter } from "./schema";

/** The Atamu Book (PRD F6). One entry = one spread. Sourced from public records; client to verify. */
export const chapters = z
  .array(chapter)
  .parse([
    {
      year: "1991",
      title: "Four friends, one idea",
      body: "In Lagos, Isaac Evwierhurhoma, Godwin Onodjakeh, Friday Okwoka and Joseph Omovogho Erhirhie founded a club for young Urhobo professionals: apolitical, ambitious and loyal to home.",
      order: 1,
    },
    {
      year: "2000",
      title: "The first Atamu Day",
      body: "The club launched its lecture series at the Chartered Institute of Bankers auditorium, under the theme “Atamu r'Urhobo”.",
      order: 2,
    },
    {
      year: "2001",
      title: "A dictionary for a language",
      body: "At ten years old, the club launched the Dictionary of the Urhobo Language, an investment in the tongue that binds the nation.",
      order: 3,
    },
    {
      year: "2004",
      title: "Honouring Mariere",
      body: "Atamu renovated Mariere Hall at the University of Lagos and unveiled a statue of Chief Jereton Mariere, the university's first Chancellor.",
      order: 4,
    },
    {
      year: "2006",
      title: "A fund for the future",
      body: "At fifteen, the club held its first Atamu Awards and launched the ₦100 million Atamu Education Endowment Fund.",
      order: 5,
    },
    {
      year: "2021 – 2024",
      title: "Going home, giving back",
      body: "Annual retreats in Ughelli and Abraka, the finishing school for young people, free medical outreach in Eku and support for displaced families from Okuama.",
      order: 6,
    },
    {
      year: "Today",
      title: "The next chapter",
      body: "Thirty-five years on, Atamu is still a home for Urhobo professionals who want to do something real. The next chapter is yours to write.",
      order: 7,
    },
  ])
  .sort((a, b) => a.order - b.order);
