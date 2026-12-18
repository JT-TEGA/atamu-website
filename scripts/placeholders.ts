/**
 * Lists every piece of content still marked as a placeholder.
 * Run: npm run placeholders
 */
import { site } from "../src/content/site";
import { allImages } from "../src/content/images";
import { programmes } from "../src/content/programmes";
import { events } from "../src/content/events";
import { people } from "../src/content/people";
import { voices } from "../src/content/voices";

const out: string[] = [];
site.placeholders.forEach((p) => out.push(`site      ${p}`));
Object.entries(allImages).forEach(
  ([k, v]) => "placeholder" in v && v.placeholder && out.push(`image     ${k}: ${v.src}`),
);
programmes.forEach((p) =>
  p.stats?.forEach(
    (s) => s.placeholder && out.push(`stat      ${p.slug}: ${s.label} = ${s.value}`),
  ),
);
events.forEach((e) => e.placeholder && out.push(`event     ${e.slug}: ${e.title} (${e.start})`));
people.forEach(
  (p) => p.placeholder && out.push(`person    ${p.role}: ${p.name} (confirm still in office)`),
);
voices.forEach((v, i) => v.placeholder && out.push(`voice     #${i + 1}: placeholder quote`));

console.log(`\n${out.length} placeholder(s) to replace before launch:\n`);
console.log(out.map((l) => `  • ${l}`).join("\n"));
console.log("\nSee docs/PLACEHOLDERS.md for what to ask the club.\n");
