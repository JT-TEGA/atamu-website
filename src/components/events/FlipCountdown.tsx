"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import type { AtamuEvent } from "@/content/schema";
import { googleCalendarUrl } from "@/lib/calendar";
import { track } from "@/lib/track";

// --- a shared 1s clock (no setState in effects; null on the server) ---------
let listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | null = null;
function subscribe(cb: () => void) {
  listeners.add(cb);
  if (!timer) timer = setInterval(() => listeners.forEach((l) => l()), 1000);
  return () => {
    listeners.delete(cb);
    if (!listeners.size && timer) {
      clearInterval(timer);
      timer = null;
      listeners = new Set();
    }
  };
}
const getNow = () => Math.floor(Date.now() / 1000);
const getServerNow = () => null;

function parts(seconds: number) {
  const s = Math.max(0, seconds);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

/** One split-flap tile (ref 08). Re-keyed on change so the flap animates. */
function Tile({ value, label }: { value: number | null; label: string }) {
  const text = value === null ? "––" : String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative [perspective:400px]">
        <div className="relative flex h-20 w-[4.6rem] items-center justify-center overflow-hidden rounded-[10px] bg-teal-900 shadow-[inset_0_-2px_0_rgb(0_0_0/0.25),0_12px_24px_-12px_rgb(0_0_0/0.6)] sm:h-28 sm:w-28 md:h-32 md:w-32">
          <span
            key={text}
            className="font-label text-cream [transform-origin:50%_50%] animate-[flip_0.45s_var(--ease-out-3)] text-[2.75rem] leading-none font-bold sm:text-[4rem] md:text-[4.75rem]"
          >
            {text}
          </span>
          {/* hinge line + notches */}
          <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-black/45" />
          <span
            aria-hidden="true"
            className="absolute top-1/2 -left-1 h-3 w-2 -translate-y-1/2 rounded-sm bg-teal-950"
          />
          <span
            aria-hidden="true"
            className="absolute top-1/2 -right-1 h-3 w-2 -translate-y-1/2 rounded-sm bg-teal-950"
          />
        </div>
      </div>
      <span className="kicker text-cream/70">{label}</span>
    </div>
  );
}

type Props = { event: AtamuEvent | undefined; siteUrl: string };

/** Next-retreat countdown (PRD F8). */
export function FlipCountdown({ event, siteUrl }: Props) {
  const now = useSyncExternalStore(subscribe, getNow, getServerNow);

  if (!event) {
    return (
      <div className="text-center">
        <p className="text-h3 text-cream">Next retreat: date to be announced.</p>
        <Link
          href="/join"
          className="kicker text-coral-200 mt-6 inline-block underline underline-offset-4"
        >
          Get notified
        </Link>
      </div>
    );
  }

  const start = Math.floor(new Date(event.start).getTime() / 1000);
  const passed = now !== null && now >= start;

  if (passed) {
    return (
      <div className="text-center">
        <p className="text-h3 text-cream">The {event.title} has happened. Next date coming soon.</p>
        <Link
          href="/events"
          className="kicker text-coral-200 mt-6 inline-block underline underline-offset-4"
        >
          See the news
        </Link>
      </div>
    );
  }

  const p = now === null ? null : parts(start - now);
  const dateLabel = new Intl.DateTimeFormat("en-NG", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Lagos",
  }).format(new Date(event.start));

  return (
    <div className="flex flex-col items-center text-center">
      <div
        role="timer"
        aria-label={`Time until ${event.title}`}
        className="flex items-start justify-center gap-2 sm:gap-4 md:gap-6"
      >
        <Tile value={p?.days ?? null} label="Days" />
        <Tile value={p?.hours ?? null} label="Hours" />
        <Tile value={p?.minutes ?? null} label="Minutes" />
        <Tile value={p?.seconds ?? null} label="Seconds" />
      </div>
      <p className="text-cream/85 mt-8">
        {dateLabel} · {event.location}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a
          href={`/events/${event.slug}/calendar.ics`}
          onClick={() => track("calendar_added", { type: "ics" })}
          className="bg-coral-600 hover:bg-coral-700 inline-flex min-h-12 items-center rounded-full px-6 font-semibold text-white transition-colors"
        >
          Add to calendar
        </a>
        <a
          href={googleCalendarUrl(event, siteUrl)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("calendar_added", { type: "google" })}
          className="border-cream/60 text-cream hover:bg-cream hover:text-ink inline-flex min-h-12 items-center rounded-full border px-6 font-semibold transition-colors"
        >
          Google Calendar
        </a>
      </div>
    </div>
  );
}
