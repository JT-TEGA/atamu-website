"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { places } from "@/content/places";
import { programmes } from "@/content/programmes";
import type { Place } from "@/content/schema";

/**
 * Clickable Urhoboland map (PRD F7, ref 11). Stylised "clay" illustration in
 * SVG with HTML button hotspots positioned by % from content/places.ts.
 * Not to scale: Lagos is pulled closer so the journey home reads at a glance.
 */
function MapArt() {
  return (
    <svg viewBox="0 0 1000 700" className="block h-auto w-full" aria-hidden="true">
      <defs>
        <filter id="clay" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#0b3638" floodOpacity=".28" />
        </filter>
        <filter id="clay-inner">
          <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="b" />
          <feOffset dy="-6" dx="-4" />
          <feComposite in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadow" />
          <feFlood floodColor="#fff" floodOpacity=".55" />
          <feComposite in2="shadow" operator="in" />
          <feComposite in2="SourceGraphic" operator="over" />
        </filter>
        <pattern id="water" width="40" height="16" patternUnits="userSpaceOnUse">
          <path
            d="M0 8 Q10 2 20 8 T40 8"
            fill="none"
            stroke="#fff4ea"
            strokeOpacity=".35"
            strokeWidth="1.5"
          />
        </pattern>
      </defs>

      {/* sea */}
      <rect width="1000" height="700" rx="28" fill="#55a6a2" />
      <rect width="1000" height="700" rx="28" fill="url(#water)" />

      {/* land */}
      <g filter="url(#clay)">
        <path
          filter="url(#clay-inner)"
          fill="#f6e7d8"
          d="M0 0 H1000 V430 C930 470 880 520 830 560 C780 600 720 640 640 630 C580 622 540 650 480 660 C420 668 380 610 330 560 C290 520 240 470 170 455 C110 442 60 452 0 470 Z"
        />
        {/* Urhoboland */}
        <path
          filter="url(#clay-inner)"
          fill="#ffd9cc"
          stroke="#d95d59"
          strokeWidth="2"
          strokeDasharray="6 6"
          d="M520 210 C600 180 700 200 760 250 C820 300 800 380 770 430 C740 490 680 520 610 500 C540 480 500 430 490 370 C480 300 470 235 520 210 Z"
        />
      </g>

      {/* rivers */}
      <g fill="none" stroke="#55a6a2" strokeLinecap="round">
        <path
          strokeWidth="7"
          d="M690 0 C680 80 700 140 660 210 C620 280 640 360 600 430 C570 490 560 560 540 650"
        />
        <path strokeWidth="4" d="M660 210 C720 260 760 330 740 420 C730 470 760 520 780 580" />
        <path strokeWidth="3" d="M600 430 C540 470 500 520 470 600" />
      </g>

      {/* journey Lagos → Urhoboland */}
      <path
        d="M180 210 C300 120 450 140 600 260"
        fill="none"
        stroke="#c8322a"
        strokeWidth="3"
        strokeDasharray="2 10"
        strokeLinecap="round"
      />

      <g
        fontFamily="var(--font-barlow-condensed)"
        fontWeight="600"
        letterSpacing="3"
        fill="#0b3638"
      >
        <text x="560" y="300" fontSize="22" opacity=".7">
          URHOBOLAND
        </text>
        <text x="60" y="560" fontSize="20" fill="#fff4ea" opacity=".9">
          ATLANTIC OCEAN
        </text>
        <text x="340" y="150" fontSize="16" fill="#c8322a" opacity=".85">
          THE JOURNEY HOME
        </text>
      </g>
    </svg>
  );
}

export function UrhoboMap() {
  const [active, setActive] = useState<Place["id"] | null>(null);
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({});
  const closeRef = useRef<HTMLButtonElement>(null);
  const place = places.find((p) => p.id === active);

  useEffect(() => {
    if (!active) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  function close() {
    const id = active;
    setActive(null);
    if (id) buttons.current[id]?.focus();
  }

  return (
    <div className="relative grid gap-6 lg:grid-cols-12 lg:items-start">
      <div className="relative lg:col-span-8" data-bead-anchor="map">
        <MapArt />
        {places.map((p) => {
          const related = programmes.filter((pr) => p.programmeSlugs.includes(pr.slug));
          const isActive = p.id === active;
          return (
            <button
              key={p.id}
              ref={(el) => {
                buttons.current[p.id] = el;
              }}
              type="button"
              onClick={() => setActive(isActive ? null : p.id)}
              aria-expanded={isActive}
              aria-controls="map-panel"
              aria-label={`${p.name}: ${related.map((r) => r.title).join(", ")}, ${p.years}`}
              style={{ left: `${p.coords.x}%`, top: `${p.coords.y}%` }}
              className="group absolute z-[2] flex min-h-11 min-w-11 -translate-x-1/2 -translate-y-1/2 items-center gap-2"
            >
              <span
                className={clsx(
                  "relative flex h-4 w-4 items-center justify-center rounded-full border-2 border-white shadow-[0_6px_14px_-4px_rgb(11_54_56/0.6)] transition-transform duration-300 group-hover:scale-125 sm:h-6 sm:w-6",
                  isActive ? "bg-coral-600 scale-125" : "bg-teal-700",
                )}
              >
                <span className="bg-coral-200 absolute inset-0 -z-10 animate-ping rounded-full opacity-40 motion-reduce:hidden" />
              </span>
              <span
                className={clsx(
                  "font-label rounded-full px-2 py-0.5 text-[0.62rem] font-semibold tracking-[0.12em] whitespace-nowrap uppercase shadow-sm transition-colors sm:px-2.5 sm:py-1 sm:text-[0.8rem]",
                  isActive ? "bg-coral-600 text-white" : "bg-cream text-ink",
                )}
              >
                {p.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Panel: side panel on desktop, bottom sheet on mobile */}
      <div
        id="map-panel"
        role="region"
        aria-label={place ? `About ${place.name}` : "Map details"}
        aria-live="polite"
        className={clsx(
          "lg:col-span-4",
          place
            ? "fixed inset-x-0 bottom-0 z-[70] max-h-[70svh] overflow-y-auto rounded-t-lg lg:static lg:max-h-none lg:rounded-lg"
            : "hidden lg:block",
        )}
        data-lenis-prevent
      >
        {place ? (
          <div className="bg-cream shadow-float lg:border-line relative p-6 lg:border lg:p-8">
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close"
              className="border-ink/20 absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full border text-xl"
            >
              ×
            </button>
            <p className="kicker text-coral-600">{place.years}</p>
            <h3 className="text-h3 mt-2 pr-12">{place.name}</h3>
            <p className="text-ink-soft mt-4">{place.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {programmes
                .filter((pr) => place.programmeSlugs.includes(pr.slug))
                .map((pr) => (
                  <li key={pr.slug}>
                    <a
                      href={`/what-we-do#${pr.slug}`}
                      className="border-ink/20 hover:border-coral-600 hover:text-coral-600 inline-flex min-h-10 items-center rounded-full border px-4 text-sm font-medium transition-colors"
                    >
                      {pr.title}
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        ) : (
          <div className="border-line rounded-lg border p-8">
            <p className="kicker text-coral-600">Where we work</p>
            <p className="text-h3 mt-2">Tap a place on the map.</p>
            <p className="text-ink-soft mt-4">
              From Lagos, where we were founded, to the towns of Urhoboland where we hold retreats,
              teach and run free medical outreach.
            </p>
          </div>
        )}
      </div>

      {/* No-JS / screen reader friendly list */}
      <noscript>
        <ul>
          {places.map((p) => (
            <li key={p.id}>
              <strong>{p.name}</strong> ({p.years}): {p.summary}
            </li>
          ))}
        </ul>
      </noscript>
    </div>
  );
}
