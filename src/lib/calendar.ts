import type { AtamuEvent } from "@/content/schema";

const toICSDate = (iso: string) =>
  new Date(iso)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");

const escapeICS = (s: string) =>
  s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

/** Default event length when no end is given: 3 hours. */
function endOf(e: AtamuEvent) {
  return e.end ?? new Date(new Date(e.start).getTime() + 3 * 3600_000).toISOString();
}

/** RFC 5545 calendar file for one event (PRD AC8.3). */
export function buildICS(e: AtamuEvent, siteUrl: string) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Atamu Social Club of Nigeria//Website//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${e.slug}@atamu-social-club`,
    `DTSTAMP:${toICSDate(e.start)}`,
    `DTSTART:${toICSDate(e.start)}`,
    `DTEND:${toICSDate(endOf(e))}`,
    `SUMMARY:${escapeICS(e.title)}`,
    `DESCRIPTION:${escapeICS(`${e.summary}\n${siteUrl}/events/${e.slug}`)}`,
    `LOCATION:${escapeICS(e.location)}`,
    `URL:${siteUrl}/events/${e.slug}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.join("\r\n") + "\r\n";
}

export function googleCalendarUrl(e: AtamuEvent, siteUrl: string) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: e.title,
    dates: `${toICSDate(e.start)}/${toICSDate(endOf(e))}`,
    details: `${e.summary}\n${siteUrl}/events/${e.slug}`,
    location: e.location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
