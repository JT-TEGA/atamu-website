"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import clsx from "clsx";
import type { Chapter } from "@/content/schema";
import { gsap, ScrollTrigger, useGSAP, registerGsap } from "@/lib/motion";

type Mode = "list" | "swipe" | "scroll";

// Which version of the book this device gets (PRD AC6.2, AC6.4, AC6.5).
function subscribeMode(cb: () => void) {
  const qs = [matchMedia("(min-width: 768px)"), matchMedia("(prefers-reduced-motion: reduce)")];
  qs.forEach((q) => q.addEventListener("change", cb));
  return () => qs.forEach((q) => q.removeEventListener("change", cb));
}
function getMode(): Mode {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return "list";
  return matchMedia("(min-width: 768px)").matches ? "scroll" : "swipe";
}
const getServerMode = (): Mode => "list";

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
        disabled={index === 0}
        aria-label="Previous page"
      >
        ←
      </button>
      <p
        className="font-label min-w-[9rem] text-center text-sm tracking-[0.16em] uppercase"
        aria-live="polite"
      >
        Chapter {index + 1} of {total}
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

/** Phones: one page at a time, swipe or buttons, simple 2D flip. */
function BookSwipe({ chapters }: { chapters: Chapter[] }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const startX = useRef<number | null>(null);
  const go = (d: 1 | -1) => {
    const next = i + d;
    if (next < 0 || next >= chapters.length) return;
    setDir(d);
    setI(next);
  };
  const c = chapters[i];
  return (
    <div>
      <div
        className="relative mx-auto max-w-md [perspective:1200px]"
        onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (startX.current === null) return;
          const dx = e.changedTouches[0].clientX - startX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          startX.current = null;
        }}
      >
        <article
          key={i}
          className={clsx(
            "shadow-float [transform-origin:left_center] overflow-hidden rounded-lg",
            dir === 1
              ? "animate-[page-in_0.5s_var(--ease-out-3)]"
              : "animate-[page-back_0.5s_var(--ease-out-3)]",
          )}
        >
          <div className="h-44">
            <YearPage c={c} n={i + 1} />
          </div>
          <div className="bg-cream min-h-[17rem]">
            <TextPage c={c} n={i + 1} total={chapters.length} />
          </div>
        </article>
      </div>
      <Controls index={i} total={chapters.length} onPrev={() => go(-1)} onNext={() => go(1)} />
    </div>
  );
}

/** Desktop/tablet: pinned, scroll-scrubbed 3D page turns. */
function BookScroll({ chapters }: { chapters: Chapter[] }) {
  const root = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [index, setIndex] = useState(0);
  const total = chapters.length;
  // leaves: cover + one per chapter except the last (which lies underneath)
  const leaves = total;

  useGSAP(
    () => {
      registerGsap();
      const leafEls = gsap.utils.toArray<HTMLElement>("[data-leaf]");
      const tl = gsap.timeline({ defaults: { ease: "power1.inOut", duration: 1 } });
      leafEls.forEach((el, i) => {
        tl.to(el, { rotateY: -180, zIndex: i + 1 }, i);
      });
      stRef.current = ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: () => `+=${window.innerHeight * (leaves * 0.75)}`,
        pin: true,
        scrub: 0.6,
        animation: tl,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const turned = Math.round(self.progress * leaves);
          setIndex(Math.min(total - 1, Math.max(0, turned - 1)));
        },
      });
    },
    { scope: root },
  );

  const goTo = (i: number) => {
    const st = stRef.current;
    if (!st) return;
    const target = st.start + ((i + 1) / leaves) * (st.end - st.start) - 2;
    const lenis = (window as Window & { __lenis?: { scrollTo: (y: number) => void } }).__lenis;
    if (lenis) lenis.scrollTo(target);
    else window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <div
      ref={root}
      tabIndex={0}
      aria-roledescription="book"
      aria-label="The Atamu Book: our history in seven chapters. Use the arrow keys to turn pages."
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") goTo(Math.min(total - 1, index + 1));
        if (e.key === "ArrowLeft") goTo(Math.max(0, index - 1));
      }}
      className="flex min-h-[100svh] flex-col items-center justify-center pt-24 pb-6"
    >
      <div className="relative aspect-[2/1.25] w-full max-w-[min(1100px,calc((100svh-13rem)*1.6))] [perspective:3600px]">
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

        {/* leaves (right half), each flips around the spine */}
        {Array.from({ length: leaves }).map((_, i) => {
          const front = i === 0 ? <Cover /> : <TextPage c={chapters[i - 1]} n={i} total={total} />;
          const back = <YearPage c={chapters[i]} n={i + 1} />;
          return (
            <div
              key={i}
              data-leaf
              style={{ zIndex: leaves - i }}
              className="absolute inset-y-0 right-0 w-1/2 [transform-origin:left_center] [transform-style:preserve-3d]"
            >
              <div className="bg-cream absolute inset-0 overflow-hidden rounded-r-lg shadow-[inset_12px_0_24px_-16px_rgb(0_0_0/0.25)] [backface-visibility:hidden]">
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
          className="pointer-events-none absolute inset-y-0 left-1/2 z-[50] w-8 -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgb(0_0_0/0.12),transparent)]"
        />
      </div>

      <Controls
        index={index}
        total={total}
        onPrev={() => goTo(Math.max(0, index - 1))}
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
  if (mode === "swipe") return <BookSwipe chapters={chapters} />;
  return <BookList chapters={chapters} />;
}
