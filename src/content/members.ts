import { z } from "zod";
import { member } from "./schema";
import { exco } from "./people";

/**
 * The members directory (/members). One entry per member: name, title
 * (their role in the club or their profession) and an optional photo.
 *
 * To add a photo: upload it to Cloudinary (folder atamu/members) and set
 *   photo: { src: "https://res.cloudinary.com/...", alt: "Portrait of ..." }
 * Without a photo the card shows the member's initials instead.
 *
 * PLACEHOLDER: only the executive committee is listed until the club sends
 * the full member list (docs/PLACEHOLDERS.md).
 */
const others = z.array(member).parse([
  // { name: "Full Name", title: "Member" },
]);

export const members = [
  ...exco.map((p) => ({
    name: p.name,
    title: p.honour ? `${p.role} · ${p.honour}` : p.role,
    photo: p.photo,
    placeholder: p.placeholder,
  })),
  ...others,
];
