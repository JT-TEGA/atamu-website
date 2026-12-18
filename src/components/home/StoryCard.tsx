import Image from "next/image";
import Link from "next/link";
import type { Programme } from "@/content/schema";

/** Editorial story card (PRD F4, ref 01). Whole card is one link target. */
export function StoryCard({ programme, priority }: { programme: Programme; priority?: boolean }) {
  return (
    <article data-reveal className="group relative flex flex-col">
      <div
        data-bead-anchor={programme.slug}
        data-bead-corner="tr"
        className="bg-cream-deep relative aspect-[4/5] overflow-hidden rounded-md"
      >
        <Image
          src={programme.image.src}
          alt={programme.image.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-focus-within:scale-[1.04] group-hover:scale-[1.04]"
        />
      </div>
      <p className="kicker text-coral-600 mt-5">{programme.label}</p>
      <h3 className="text-h3 mt-2">
        <Link
          href={`/what-we-do#${programme.slug}`}
          className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
        >
          {programme.title}
        </Link>
      </h3>
      <p className="text-ink-soft mt-3 max-w-[38ch]">{programme.summary}</p>
      <span
        aria-hidden="true"
        className="kicker text-ink relative mt-5 inline-flex w-fit items-center gap-2 pb-1"
      >
        Read the story
        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        <span className="bg-ink absolute bottom-0 left-0 h-px w-full" />
        <span className="bg-coral-600 absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 group-focus-within:scale-x-100 group-hover:scale-x-100" />
      </span>
      {/* Visible focus ring for the stretched link */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 rounded-md group-has-[:focus-visible]:outline-2 group-has-[:focus-visible]:outline-teal-700"
      />
    </article>
  );
}
