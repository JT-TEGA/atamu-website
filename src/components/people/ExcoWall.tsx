import Image from "next/image";
import clsx from "clsx";
import type { Person } from "@/content/schema";

export function initials(name: string) {
  return name
    .replace(/^(Dr\.|Capt\.|Prof\.|Chief|Olorogun|Mr\.|Mrs\.)\s+/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

/** Portrait or monogram (PRD AC10.2): never a broken image or stock face. */
export function Portrait({ person, className }: { person: Person; className?: string }) {
  return (
    <div
      className={clsx(
        "border-cream relative aspect-[3/4] overflow-hidden rounded-t-full border-4 bg-teal-950",
        className,
      )}
    >
      {person.photo ? (
        <Image
          src={person.photo.src}
          alt={person.photo.alt || person.name}
          fill
          sizes="(min-width: 1024px) 12vw, 40vw"
          className="object-cover grayscale"
        />
      ) : (
        <div className="on-dark text-cream flex h-full w-full flex-col items-center justify-center">
          <span
            aria-hidden="true"
            className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-none"
          >
            {initials(person.name)}
          </span>
          <span aria-hidden="true" className="mt-3 flex gap-1">
            {[0, 1, 2].map((i) => (
              <span key={i} className="bg-coral-600 block h-2 w-2 rounded-full" />
            ))}
          </span>
        </div>
      )}
    </div>
  );
}

const LETTERS = ["E", "X", "C", "O"] as const;

/** EXCO letter wall (PRD F10, ref 04): two executives per giant coral letter. */
export function ExcoWall({ exco }: { exco: Person[] }) {
  const groups = LETTERS.map((l, i) => ({ letter: l, people: exco.slice(i * 2, i * 2 + 2) }));

  return (
    <div>
      <ol
        className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-6"
        aria-label="Executive committee"
      >
        {groups.map(({ letter, people }) => (
          <li key={letter} className="relative">
            <span
              aria-hidden="true"
              className="font-display text-coral-600 block text-center text-[clamp(10rem,40vw,22rem)] leading-[0.78] select-none lg:text-[clamp(12rem,20vw,22rem)]"
            >
              {letter}
            </span>
            <ul className="relative -mt-[38%] grid grid-cols-2 gap-2 px-1 sm:gap-3">
              {people.map((p) => (
                <li key={p.name} className="text-center">
                  <Portrait person={p} />
                  <p className="mt-3 text-[0.92rem] leading-tight font-semibold">{p.name}</p>
                  <p className="kicker text-ink-soft mt-1 text-[0.72rem]">{p.role}</p>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
