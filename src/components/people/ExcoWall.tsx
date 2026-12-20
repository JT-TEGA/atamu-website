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
export function Portrait({
  person,
  className,
}: {
  person: Pick<Person, "name" | "photo">;
  className?: string;
}) {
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

/**
 * Executive Committee (PRD F10): the full title as a large two-line wordmark,
 * then the committee as portrait cards. Fits any width without overlapping.
 */
export function ExcoWall({ exco }: { exco: Person[] }) {
  return (
    <div>
      <p
        aria-hidden="true"
        className="font-display text-coral-600 text-[clamp(3.25rem,11vw,10rem)] leading-[0.85] tracking-[-0.02em] select-none"
      >
        Executive
        <br />
        <em className="text-teal-700">Committee</em>
      </p>
      <ul
        className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 md:mt-16 lg:grid-cols-4 lg:gap-x-8"
        aria-label="Executive Committee"
      >
        {exco.map((p) => (
          <li key={p.name}>
            <Portrait person={p} />
            <p className="mt-4 leading-tight font-semibold">{p.name}</p>
            <p className="kicker text-ink-soft mt-1.5 text-[0.75rem]">{p.role}</p>
            {p.honour && <p className="text-ink-soft mt-1 text-sm">{p.honour}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
