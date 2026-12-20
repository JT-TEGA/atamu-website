"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import clsx from "clsx";
import type { Chapter } from "@/content/schema";
import { gsap, ScrollTrigger, useGSAP, registerGsap } from "@/lib/motion";

type Mode = "list" | "scroll";

// Which version of the book this device gets (PRD AC6.2, AC6.4, AC6.5).
function subscribeMode(cb: () => void) {
  const qs = [matchMedia("(min-width: 768px)"), matchMedia("(prefers-reduced-motion: reduce)")];
  qs.forEach((q) => q.addEventListener("change", cb));
  return () => qs.forEach((q) => q.removeEventListener("change", cb));
}
function getMode(): Mode {
  return matchMedia("(prefers-reduced-motion: reduce)").matches ? "list" : "scroll";
}
const getServerMode = (): Mode => "list";
const getWide = () => matchMedia("(min-width: 768px)").matches;
const getServerWide = () => true;

/* ---------- page faces ---------------------------------------------------- */

function TextPage({ c, n, total }: { c: Chapter; n: number; total: number }) {
  return (
    <div className="flex h-full flex-col justify-between p-7 md:p-10 lg:p-12">
      <div>
        <p className="kicker text-coral-600">
          Chapter {n} of {total}
        </p>
        <h3 className="text-h3 mt-4">{c.title}</h3>
        <p className="text-ink-soft mt-5 text-[0.98rem] leading-relaxed md:text-base">{c.body}</p>
      </div>
      <p className="font-label text-ink/40 text-right text-sm tracking-widest">{n * 2}</p>
    </div>
  );
}

function YearPage({ c, n }: { c: Chapter; n: number }) {
  return (
    <div className="on-dark text-cream relative flex h-full flex-col justify-between overflow-hidden bg-teal-950 p-7 md:p-10 lg:p-12">
      <svg
        aria-hidden="true"
        className="absolute -right-16 -bottom-16 h-72 w-72 opacity-15"
        viewBox="0 0 100 100"
      >
        {Array.from({ length: 9 }).map((_, i) => (
          <circle key={i} cx={20 + i * 8} cy={80 - i * 7} r="5" fill="#c8322a" />
        ))}
      </svg>
      <p className="kicker text-coral-200">The Atamu Book</p>
      <p className="font-display relative text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.9]">
        {c.year}
      </p>
      <p className="font-label text-cream/40 text-sm tracking-widest">{n * 2 - 1}</p>
    </div>
  );
}

function Cover() {
  return (
    <div className="on-dark grain text-cream flex h-full flex-col justify-between bg-teal-950 p-8 md:p-12">
      <p className="kicker text-coral-200 relative z-[2]">Est. 1991</p>
      <div className="relative z-[2]">
        <p className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95]">
          The Atamu <em className="text-coral-200">Book</em>
        </p>
        <p className="text-cream/70 mt-4 max-w-xs">
          Thirty-five years of Unity &amp; Progress, one page at a time.
        </p>
      </div>
      <p className="font-label text-cream/50 relative z-[2] text-sm tracking-widest">
        Scroll to turn →
      </p>
    </div>
  );
}

/* ---------- versions ------------------------------------------------------ */

/** Reduced motion / no JS / server: readable stacked chapters. */
function BookList({ chapters }: { chapters: Chapter[] }) {
  return (
    <ol className="grid gap-6 md:grid-cols-2">
      {chapters.map((c, i) => (
        <li
          key={c.order}
          className="bg-cream-deep grid overflow-hidden rounded-lg sm:grid-cols-[10rem_1fr]"
        >
          <div className="on-dark text-cream flex items-end bg-teal-950 p-6">
            <span className="font-display text-[2.6rem] leading-none">{c.year}</span>
          </div>
          <section aria-labelledby={`ch-${c.order}`} className="p-6">
            <p className="kicker text-coral-600">
              Chapter {i + 1} of {chapters.length}
            </p>
            <h3 id={`ch-${c.order}`} className="text-h3 mt-2">
              {c.title}
            </h3>
            <p className="text-ink-soft mt-3">{c.body}</p>
          </section>
        </li>
      ))}
    </ol>
  );
}

function Controls({
  index,
  total,
  onPrev,
  onNext,
  light,
}: {
  index: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  light?: boolean;
}) {
  const btn = clsx(
    "flex h-12 w-12 items-center justify-center rounded-full border transition-colors disabled:opacity-30",
    light
      ? "border-cream/40 hover:bg-cream hover:text-ink"
      : "border-ink/30 hover:bg-ink hover:text-cream",
  );
  return (
    <div className="mt-8 flex items-center justify-center gap-4">
      <button
        type="button"
        className={btn}
        onClick={onPrev}
        disabled={index < 0}
        aria-label="Previous page"
      >
        ←
      </button>
      <p
        className="font-label min-w-[9rem] text-center text-sm tracking-[0.16em] uppercase"
        aria-live="polite"
      >
        {index < 0 ? "Cover" : `Chapter ${index + 1} of ${total}`}
      </p>
      <button
        type="button"
        className={btn}
        onClick={onNext}
        disabled={index === total - 1}
        aria-label="Next page"
      >
        →
      </button>
    </div>
  );
}

/** Phones: one page carrying the year band and the chapter text. */
function PhonePage({ c, n, total }: { c: Chapter; n: number; total: number }) {
  return (
    <div className="flex h-full flex-col">
      <div className="h-[34%] shrink-0">
        <YearPage c={c} n={n} />
      </div>
      <div className="bg-cream min-h-0 flex-1">
        <TextPage c={c} n={n} total={total} />
      </div>
    </div>
  );
}

/**
 * Pinned 3D page turns on every device. Desktop/tablet: a two-page spread.
 * Phones: a single page that turns around its left edge. Scrolling settles on
 * one page at a time (snap), so a small scroll never leaves a page half-turned.
 */
function BookScroll({ chapters }: { chapters: Chapter[] }) {
  const root = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  // -1 while the cover is closed, then 0..total-1
  const [index, setIndex] = useState(-1);
  const wide = useSyncExternalStore(subscribeMode, getWide, getServerWide);
  const total = chapters.length;
  // leaves: cover + one per chapter except the last (which lies underneath)
  const leaves = total;

  useGSAP(
    () => {
      registerGsap();
      const leafEls = gsap.utils.toArray<HTMLElement>("[data-leaf]");
      const tl = gsap.timeline({ defaults: { ease: "power2.inOut", duration: 1 } });
      leafEls.forEach((el, i) => {
        // the turn uses the middle 80% of its slot, so each page rests a moment
        tl.to(el, { rotateY: -180, zIndex: i + 1, duration: 0.8 }, i + 0.1);
      });
      tl.set({}, {}, leaves); // keep the slots exactly 1 long
      stRef.current = ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        // a full screen of scrolling per page turn
        end: () => `+=${window.innerHeight * leaves}`,
        pin: true,
        scrub: 0.5,
        animation: tl,
        invalidateOnRefresh: true,
        snap: {
          snapTo: 1 / leaves,
          duration: { min: 0.35, max: 0.8 },
          delay: 0.08,
          ease: "power2.inOut",
          inertia: false,
        },
        onUpdate: (self) => {
          const turned = Math.round(self.progress * leaves);
          setIndex(Math.min(total - 1, Math.max(-1, turned - 1)));
        },
      });
    },
    { scope: root },
  );

  const goTo = (i: number) => {
    const st = stRef.current;
    if (!st) return;
    const target = Math.round(st.start + ((i + 1) / leaves) * (st.end - st.start));
    // Jump straight to the page; the scrub tween animates the turn (~0.5s),
    // so the arrows respond instantly instead of slowly scrolling a full screen.
    const lenis = (
      window as Window & {
        __lenis?: { scrollTo: (y: number, o?: { immediate?: boolean; force?: boolean }) => void };
      }
    ).__lenis;
    if (lenis) lenis.scrollTo(target, { immediate: true, force: true });
    else window.scrollTo({ top: target, behavior: "instant" });
  };

  return (
    <div
      ref={root}
      tabIndex={0}
      aria-roledescription="book"
      aria-label="The Atamu Book: our history in seven chapters. Use the arrow keys to turn pages."
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") goTo(Math.min(total - 1, index + 1));
        if (e.key === "ArrowLeft") goTo(Math.max(-1, index - 1));
      }}
      className="flex min-h-[100svh] flex-col items-center justify-center overflow-x-clip pt-20 pb-4 md:pt-24 md:pb-6"
    >
      <div
        className={clsx(
          "relative w-full",
          wide
            ? "aspect-[2/1.25] max-w-[min(1100px,calc((100svh-13rem)*1.6))] [perspective:3600px]"
            : "aspect-[3/4.3] max-w-[min(26rem,calc((100svh-12rem)*0.7))] [perspective:1800px]",
        )}
      >
        {wide ? (
          <>
            {/* left base page */}
            <div className="bg-cream-deep shadow-float absolute inset-y-0 left-0 w-1/2 overflow-hidden rounded-l-lg">
              <div className="text-ink/30 flex h-full items-center justify-center p-10 text-center">
                <p className="font-display text-h3">Atamu r&apos;Urhobo</p>
              </div>
            </div>
            {/* right base page: last chapter */}
            <div className="bg-cream shadow-float absolute inset-y-0 right-0 w-1/2 overflow-hidden rounded-r-lg">
              <TextPage c={chapters[total - 1]} n={total} total={total} />
            </div>
          </>
        ) : (
          <div className="shadow-float absolute inset-0 overflow-hidden rounded-lg">
            <PhonePage c={chapters[total - 1]} n={total} total={total} />
          </div>
        )}

        {/* leaves (right half), each flips around the spine */}
        {Array.from({ length: leaves }).map((_, i) => {
          const front =
            i === 0 ? (
              <Cover />
            ) : wide ? (
              <TextPage c={chapters[i - 1]} n={i} total={total} />
            ) : (
              <PhonePage c={chapters[i - 1]} n={i} total={total} />
            );
          const back = wide ? (
            <YearPage c={chapters[i]} n={i + 1} />
          ) : (
            <div className="bg-cream-deep h-full" />
          );
          return (
            <div
              key={i}
              data-leaf
              style={{ zIndex: leaves - i }}
              className={clsx(
                "absolute inset-y-0 right-0 [transform-origin:left_center] [transform-style:preserve-3d]",
                wide ? "w-1/2" : "w-full",
              )}
            >
              <div
                className={clsx(
                  "bg-cream absolute inset-0 overflow-hidden shadow-[inset_12px_0_24px_-16px_rgb(0_0_0/0.25)] [backface-visibility:hidden]",
                  wide ? "rounded-r-lg" : "rounded-lg",
                )}
              >
                {front}
              </div>
              <div className="absolute inset-0 [transform:rotateY(180deg)] overflow-hidden rounded-l-lg [backface-visibility:hidden]">
                {back}
              </div>
            </div>
          );
        })}
        {/* spine */}
        <div
          aria-hidden="true"
          className={clsx(
            "pointer-events-none absolute inset-y-0 z-[50] bg-[linear-gradient(90deg,transparent,rgb(0_0_0/0.12),transparent)]",
            wide
              ? "left-1/2 w-8 -translate-x-1/2"
              : "left-0 w-4 bg-[linear-gradient(90deg,rgb(0_0_0/0.18),transparent)]",
          )}
        />
      </div>

      <Controls
        index={index}
        total={total}
        onPrev={() => goTo(Math.max(-1, index - 1))}
        onNext={() => goTo(Math.min(total - 1, index + 1))}
      />

      {/* full text for assistive tech, independent of the 3D layering */}
      <div className="sr-only">
        {chapters.map((c, i) => (
          <section key={c.order}>
            <h3>
              {c.year}: {c.title}
            </h3>
            <p>{c.body}</p>
            <p>
              Chapter {i + 1} of {total}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}

/** The Atamu Book (PRD F6, ref 13). */
export function AtamuBook({ chapters }: { chapters: Chapter[] }) {
  const mode = useSyncExternalStore(subscribeMode, getMode, getServerMode);
  if (mode === "scroll") return <BookScroll chapters={chapters} />;
  return <BookList chapters={chapters} />;
}
