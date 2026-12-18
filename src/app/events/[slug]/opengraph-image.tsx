import { events } from "@/content/events";
import { renderOg, ogSize } from "@/lib/og";
import { formatDate } from "@/components/events/EventCard";

export const alt = "Atamu Social Club of Nigeria event";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = events.find((x) => x.slug === slug);
  return renderOg({
    kicker: e ? (e.kind === "retreat" ? "Annual Retreat" : "Events & News") : "Events & News",
    title: e?.title ?? "Events & News",
    sub: e
      ? [e.placeholder ? "Date to be confirmed" : formatDate(e.start), e.location]
          .filter(Boolean)
          .join(" · ")
      : undefined,
  });
}
