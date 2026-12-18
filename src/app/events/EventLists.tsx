import { cacheLife } from "next/cache";
import { events, featuredEvent } from "@/content/events";
import { EventCard } from "@/components/events/EventCard";
import { Reveal } from "@/components/ui/Reveal";

/** Splits events into upcoming / past. Cached for an hour (Cache Components). */
export async function EventLists() {
  "use cache";
  cacheLife("hours");
  // Safe here: this runs inside "use cache", so the value is cached with the output.
  // eslint-disable-next-line react-hooks/purity
  const now = Date.now();
  const upcoming = events
    .filter((e) => new Date(e.start).getTime() > now && e.slug !== featuredEvent?.slug)
    .reverse();
  const past = events.filter((e) => new Date(e.start).getTime() <= now);

  return (
    <>
      <section aria-labelledby="upcoming-title" className="container-site pt-24">
        <h2 id="upcoming-title" className="text-h2">
          Coming up
        </h2>
        {upcoming.length ? (
          <Reveal className="mt-10 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((e) => (
              <EventCard key={e.slug} event={e} />
            ))}
          </Reveal>
        ) : (
          <p className="text-ink-soft mt-6">
            No other upcoming events yet. Follow us on YouTube for highlights.
          </p>
        )}
      </section>

      <section aria-labelledby="past-title" className="container-site py-24">
        <h2 id="past-title" className="text-h2">
          From the archive
        </h2>
        <Reveal className="mt-10 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {past.map((e) => (
            <EventCard key={e.slug} event={e} />
          ))}
        </Reveal>
      </section>
    </>
  );
}
