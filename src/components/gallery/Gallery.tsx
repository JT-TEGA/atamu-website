"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import type { GalleryAlbum, GalleryPhoto } from "@/content/schema";

type Item = GalleryPhoto & { album: string };

/** Album filter, photo grid and a full-screen viewer (arrows, swipe, Escape). */
export function Gallery({ albums }: { albums: GalleryAlbum[] }) {
  const [filter, setFilter] = useState<string>("all");
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const startX = useRef<number | null>(null);

  const items: Item[] = albums
    .filter((a) => filter === "all" || a.slug === filter)
    .flatMap((a) => a.photos.map((p) => ({ ...p, album: a.title })));

  const show = (i: number) => {
    setOpen(i);
    if (!dialog.current?.open) dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  const step = useCallback(
    (d: 1 | -1) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onClose = () => setOpen(null);
    el.addEventListener("close", onClose);
    return () => el.removeEventListener("close", onClose);
  }, []);

  const current = open === null ? null : items[open];

  return (
    <div>
      <div role="group" aria-label="Albums" className="flex flex-wrap gap-2">
        {[{ slug: "all", title: "All photos" }, ...albums].map((a) => (
          <button
            key={a.slug}
            type="button"
            aria-pressed={filter === a.slug}
            onClick={() => setFilter(a.slug)}
            className={clsx(
              "font-label rounded-full border px-4 py-2 text-sm font-semibold tracking-[0.1em] uppercase transition-colors",
              filter === a.slug
                ? "text-cream border-teal-950 bg-teal-950"
                : "border-ink/20 hover:border-ink",
            )}
          >
            {a.title}
          </button>
        ))}
      </div>

      <ul className="mt-10 columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
        {items.map((p, i) => (
          <li key={`${p.src}-${i}`} className="mb-3 break-inside-avoid sm:mb-4">
            <button
              type="button"
              onClick={() => show(i)}
              className="group relative block w-full overflow-hidden rounded-lg bg-teal-950"
              aria-label={`Open photo: ${p.caption ?? p.alt}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                width={p.width}
                height={p.height}
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <span className="from-ink/70 text-cream absolute inset-x-0 bottom-0 bg-gradient-to-t to-transparent p-3 pt-10 text-left text-xs opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="font-label block tracking-[0.12em] uppercase">{p.album}</span>
                {p.caption && <span className="mt-1 block text-sm">{p.caption}</span>}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        data-lenis-prevent
        onClick={(e) => e.target === e.currentTarget && close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (startX.current === null) return;
          const dx = e.changedTouches[0].clientX - startX.current;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          startX.current = null;
        }}
        className="text-cream m-0 h-[100dvh] max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-[#071f20]/[0.98]"
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-8">
              <p className="font-label text-sm tracking-[0.16em] uppercase" aria-live="polite">
                {current.album} · {open! + 1} / {items.length}
              </p>
              <button
                type="button"
                onClick={close}
                aria-label="Close photo viewer"
                className="border-cream/40 hover:bg-cream hover:text-ink flex h-12 w-12 items-center justify-center rounded-full border text-xl transition-colors"
              >
                ×
              </button>
            </div>
            <div className="relative min-h-0 flex-1" onClick={close}>
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                className="animate-[fade-in_0.25s_ease-out] object-contain px-2 sm:px-20"
                onClick={(e) => e.stopPropagation()}
              />
              {items.length > 1 && (
                <>
                  <ViewerArrow dir={-1} onClick={() => step(-1)} />
                  <ViewerArrow dir={1} onClick={() => step(1)} />
                </>
              )}
            </div>
            <p className="text-cream/80 min-h-[4rem] px-4 py-4 text-center sm:px-8">
              {current.caption ?? ""}
            </p>
          </div>
        )}
      </dialog>
    </div>
  );
}

function ViewerArrow({ dir, onClick }: { dir: 1 | -1; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label={dir === 1 ? "Next photo" : "Previous photo"}
      className={clsx(
        "border-cream/40 bg-ink/40 hover:bg-cream hover:text-ink absolute top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur transition-colors",
        dir === 1 ? "right-3 sm:right-6" : "left-3 sm:left-6",
      )}
    >
      {dir === 1 ? "→" : "←"}
    </button>
  );
}
