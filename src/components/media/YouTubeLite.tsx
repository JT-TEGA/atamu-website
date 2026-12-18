"use client";

import { useState } from "react";
import Image from "next/image";
import type { ImageRef } from "@/content/schema";
import { track } from "@/lib/track";

/**
 * Click-to-load YouTube (PRD F15). Shows our own poster image, so nothing
 * from YouTube loads (no scripts, no cookies) until the visitor presses play.
 * Without JavaScript the button is a plain link to the video on YouTube.
 */
export function YouTubeLite({
  id,
  title,
  poster,
}: {
  id: string;
  title: string;
  poster: ImageRef;
}) {
  const [playing, setPlaying] = useState(false);
  const watchUrl = `https://www.youtube.com/watch?v=${id}`;

  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-lg bg-teal-950">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <a
            href={watchUrl}
            onClick={(e) => {
              e.preventDefault();
              setPlaying(true);
              track("video_played", { id });
            }}
            className="group absolute inset-0 block"
            aria-label={`Play video: ${title}`}
          >
            <Image
              src={poster.src}
              alt=""
              fill
              sizes="(min-width: 768px) 720px, 100vw"
              className="object-cover opacity-70 transition-opacity group-hover:opacity-80"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-teal-950/80 to-transparent" />
            <span
              aria-hidden="true"
              className="bg-coral-600 group-hover:bg-coral-700 absolute top-1/2 left-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-white shadow-[0_0_0_10px_rgb(200_50_42/0.25)] transition-transform group-hover:scale-105 motion-reduce:transition-none"
            >
              <svg viewBox="0 0 24 24" className="ml-1 size-8" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </a>
        )}
      </div>
      <figcaption className="text-ink-soft mt-3 text-sm">{title}</figcaption>
    </figure>
  );
}
