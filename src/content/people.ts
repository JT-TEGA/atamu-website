import { z } from "zod";
import { person } from "./schema";

/** Leadership (PRD F10). EXCO elected March 2023, confirm with the club before launch. */
export const people = z.array(person).parse([
  {
    name: "Chief Victor Avwerosuo Erivwode",
    role: "President",
    honour: "Commissioner of Police",
    group: "exco",
    order: 1,
  },
  {
    name: "Dr. Benson Uwheru",
    role: "Vice President",
    group: "exco",
    term: "2023 –",
    order: 2,
    placeholder: true,
  },
  {
    name: "Edwin Efekokha",
    role: "General Secretary",
    group: "exco",
    term: "2023 –",
    order: 3,
    placeholder: true,
  },
  {
    name: "Valmon Toby-Lade",
    role: "Treasurer",
    group: "exco",
    term: "2023 –",
    order: 4,
    placeholder: true,
  },
  {
    name: "Celestine Okorigba",
    role: "Financial Secretary",
    group: "exco",
    term: "2023 –",
    order: 5,
    placeholder: true,
  },
  {
    name: "Capt. Jonathan Nani",
    role: "Publicity Secretary",
    group: "exco",
    term: "2023 –",
    order: 6,
    placeholder: true,
  },
  {
    name: "Igho Obajuwana",
    role: "Provost",
    group: "exco",
    term: "2023 –",
    order: 7,
    placeholder: true,
  },
  {
    name: "Dr. Philip Ejogbamu",
    role: "Assistant Secretary",
    group: "exco",
    term: "2023 –",
    order: 8,
    placeholder: true,
  },

  { name: "Isaac Evwierhurhoma", role: "Founder", group: "founder", order: 1 },
  { name: "Godwin Onodjakeh", role: "Founder", group: "founder", order: 2 },
  { name: "Friday Okwoka", role: "Founder", group: "founder", order: 3 },
  { name: "Joseph Omovogho Erhirhie", role: "Founder", group: "founder", order: 4 },

  { name: "Isaac Evwierhurhoma", role: "Past President", group: "past-president", order: 1 },
  { name: "David Akoro", role: "Past President", group: "past-president", order: 2 },
  { name: "Friday Ebojoh", role: "Past President", group: "past-president", order: 3 },
  {
    name: "Francis Daniel-Okumagba",
    role: "Past President",
    group: "past-president",
    term: "c. 2004",
    order: 4,
  },
  {
    name: "Obaro Osah",
    role: "Past President",
    group: "past-president",
    term: "c. 2006 – 2008",
    order: 5,
  },
  {
    name: "Johnson Agagbo",
    role: "Past President",
    group: "past-president",
    term: "c. 2016",
    order: 6,
  },

  { name: "O.J.A. Idudu", role: "Patron", group: "patron", order: 1 },
  { name: "Prof. G.G. Darah", role: "Patron", group: "patron", order: 2 },
  { name: "Godwin Etakibuebu", role: "Patron", group: "patron", order: 3 },
  { name: "O.C. Majoroh", role: "Patron", group: "patron", order: 4 },
  { name: "Olorogun O'tega Emerhor", role: "Patron", group: "patron", order: 5 },
]);

const byGroup = (g: z.infer<typeof person>["group"]) =>
  people.filter((p) => p.group === g).sort((a, b) => a.order - b.order);

export const exco = byGroup("exco");
export const founders = byGroup("founder");
export const pastPresidents = byGroup("past-president");
export const patrons = byGroup("patron");
