import Image from "next/image";
import Link from "next/link";
import type { AtamuEvent } from "@/content/schema";

const fmt = new Intl.DateTimeFormat("en-NG", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Africa/Lagos",
});

export const formatDate = (iso: string) => fmt.format(new Date(iso));

const kindLabel: Record<AtamuEvent["kind"], string> = {
  retreat: "Retreat",
  outreach: "Outreach",
  lecture: "Lecture",
  award: "Awards",
  news: "News",
};

export function EventCard({ event }: { event: AtamuEvent }) {
  return (
    <article data-reveal className="group relative flex flex-col">
      <div className="bg-cream-deep relative aspect-[4/3] overflow-hidden rounded-md">
        <Image
          src={event.image.src}
          alt={event.image.alt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <p className="kicker text-coral-600 mt-5">
        {kindLabel[event.kind]} · <time dateTime={event.start}>{formatDate(event.start)}</time>
      </p>
      <h3 className="text-h3 mt-2">
        <Link
          href={`/events/${event.slug}`}
          className="after:absolute after:inset-0 after:content-['']"
        >
          {event.title}
        </Link>
      </h3>
      <p className="text-ink-soft mt-3">{event.summary}</p>
    </article>
  );
}
