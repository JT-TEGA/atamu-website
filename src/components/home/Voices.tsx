"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import clsx from "clsx";
import type { Voice } from "@/content/schema";
import { img } from "@/content/images";

/** Wrap highlighted phrases in coral spans (PRD AC9.3). */
function highlight(quote: string, phrases: string[]) {
  if (!phrases.length) return quote;
  const esc = phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = quote.split(new RegExp(`(${esc.join("|")})`, "gi"));
  return parts.map((part, i) =>
    phrases.some((p) => p.toLowerCase() === part.toLowerCase()) ? (
      <span key={i} className="text-coral-600">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

const fallbackImages = [img("retreat"), img("lecture")];

/** Split testimonial panels (PRD F9, ref 10). Manual only, never auto-advances. */
export function Voices({ voices }: { voices: Voice[] }) {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const count = voices.length;
  if (!count) return null;

  const go = (d: number) => setIndex((i) => (i + d + count) % count);
  const v = voices[index];
  const photo = v.image ?? fallbackImages[index % fallbackImages.length];

  return (
    <section aria-labelledby="voices-title" className="container-site py-24 md:py-32">
      <h2 id="voices-title" className="sr-only">
        Voices from our members
      </h2>
      <div
        className="bg-cream-deep relative grid overflow-hidden rounded-lg md:grid-cols-2"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        <figure className="relative flex flex-col justify-between gap-10 p-8 sm:p-12 lg:p-16">
          <span
            aria-hidden="true"
            className="font-display text-coral-400 -mt-6 -ml-2 block text-[9rem] leading-none blur-[1px] select-none md:text-[12rem]"
          >
            “
          </span>
          <blockquote
            aria-live="polite"
            className="font-label text-quote -mt-16 font-semibold tracking-[0.01em] uppercase md:-mt-24"
          >
            {highlight(v.quote, v.highlight)}
          </blockquote>
          <figcaption className="border-line border-t pt-4">
            <span className="block font-semibold">{v.name}</span>
            <span className="text-ink-soft text-sm">{v.role}</span>
          </figcaption>

          {count > 1 && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous quote"
                className="border-ink/30 hover:bg-ink hover:text-cream flex h-12 w-12 items-center justify-center rounded-full border transition-colors"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next quote"
                className="border-ink/30 hover:bg-ink hover:text-cream flex h-12 w-12 items-center justify-center rounded-full border transition-colors"
              >
                →
              </button>
              <span className="font-label ml-2 text-sm tracking-widest">
                {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>
            </div>
          )}
        </figure>

        <div className="relative min-h-[20rem] md:min-h-[36rem]">
          {voices.map((_, i) => {
            const p = voices[i].image ?? fallbackImages[i % fallbackImages.length];
            return (
              <Image
                key={i}
                src={p.src}
                alt={i === index ? p.alt : ""}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className={clsx(
                  "object-cover grayscale-[35%] transition-opacity duration-700",
                  i === index ? "opacity-100" : "opacity-0",
                )}
              />
            );
          })}
          <span
            aria-hidden="true"
            className="font-display text-coral-400 absolute right-6 bottom-0 text-[9rem] leading-[0.6] blur-[1px] select-none md:text-[12rem]"
          >
            ”
          </span>
          <span className="sr-only">{photo.alt}</span>
        </div>
      </div>
    </section>
  );
}
