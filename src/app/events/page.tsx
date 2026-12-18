import type { Metadata } from "next";
import { Suspense } from "react";
import { events, featuredEvent } from "@/content/events";
import { site } from "@/content/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { FlipCountdown } from "@/components/events/FlipCountdown";
import { EventCard } from "@/components/events/EventCard";
import { Reveal } from "@/components/ui/Reveal";
import { EventLists } from "./EventLists";

export const metadata: Metadata = {
  title: "Events & News",
  description:
    "Count down to the next Atamu annual retreat and add it to your calendar, plus news from past retreats, medical outreach and club events in Urhoboland.",
};

export default function EventsPage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return (
    <>
      <PageHeader
        kicker="Events & news"
        title={
          <>
            Where we <em className="text-teal-700">meet next.</em>
          </>
        }
      />

      <section aria-labelledby="next-title" className="on-dark grain text-cream bg-teal-950">
        <div className="container-site relative z-[2] py-20 text-center md:py-28">
          <p className="kicker text-coral-200">Next gathering</p>
          <h2 id="next-title" className="text-h2 mt-4 mb-12">
            {featuredEvent?.title ?? "The next retreat"}
          </h2>
          <FlipCountdown event={featuredEvent} siteUrl={siteUrl} />
        </div>
      </section>

      {/* Upcoming vs past depends on today's date, so it renders on request. */}
      <Suspense
        fallback={
          <section className="container-site py-24">
            <Reveal className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((e) => (
                <EventCard key={e.slug} event={e} />
              ))}
            </Reveal>
          </section>
        }
      >
        <EventLists />
      </Suspense>

      <section className="container-site pb-24 text-center">
        <p className="text-ink-soft">
          More highlights on our{" "}
          <a
            href={site.socials.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-700 underline underline-offset-4"
          >
            YouTube channel
          </a>
          .
        </p>
      </section>
    </>
  );
}
