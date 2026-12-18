import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { events } from "@/content/events";
import { formatDate } from "@/components/events/EventCard";
import { StoryLink, ButtonLink } from "@/components/ui/Button";
import { metaDescription } from "@/lib/seo";
import { YouTubeLite } from "@/components/media/YouTubeLite";

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata(props: PageProps<"/events/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const e = events.find((x) => x.slug === slug);
  if (!e) return {};
  const description = metaDescription(e.summary, e.location ? `${e.location}.` : undefined);
  return {
    title: e.title,
    description,
    openGraph: { type: "article", title: e.title, description },
  };
}

export default async function EventPage(props: PageProps<"/events/[slug]">) {
  const { slug } = await props.params;
  const e = events.find((x) => x.slug === slug);
  if (!e) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.title,
    startDate: e.start,
    endDate: e.end ?? e.start,
    description: e.summary,
    location: { "@type": "Place", name: e.location, address: e.location },
    organizer: { "@type": "Organization", name: "Atamu Social Club of Nigeria" },
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  };

  return (
    <article className="pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <header className="container-site max-w-4xl pt-16 md:pt-24">
        <StoryLink href="/events">Back to events</StoryLink>
        <p className="kicker text-coral-600 mt-10">
          <time dateTime={e.start}>{formatDate(e.start)}</time> · {e.location}
        </p>
        <h1 className="text-h1 mt-4">{e.title}</h1>
        <p className="text-body-l text-ink-soft mt-6">{e.summary}</p>
      </header>

      <div className="container-site mt-12 max-w-5xl">
        <div className="relative aspect-[16/9] overflow-hidden rounded-lg">
          <Image
            src={e.image.src}
            alt={e.image.alt}
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 1000px, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="container-site mt-12 max-w-3xl space-y-6">
        {(e.body ?? [e.summary]).map((p, i) => (
          <p key={i} className="text-body-l">
            {p}
          </p>
        ))}
        {e.video && (
          <div className="pt-4">
            <YouTubeLite id={e.video.youtubeId} title={e.video.title} poster={e.image} />
          </div>
        )}
        {e.source && (
          <p className="text-ink-soft pt-4 text-sm">
            Source:{" "}
            <a
              href={e.source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              {e.source.label}
            </a>
          </p>
        )}
        {e.placeholder && (
          <p className="bg-cream-deep rounded-md p-4 text-sm">
            Details for this event will be confirmed by the club.
          </p>
        )}
        <div className="flex flex-wrap gap-3 pt-8">
          <ButtonLink href="/join" arrow>
            Join Atamu
          </ButtonLink>
          <ButtonLink href={`/events/${e.slug}/calendar.ics`} variant="outline">
            Add to calendar
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
