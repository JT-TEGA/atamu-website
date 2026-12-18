"use client";

import { useRef } from "react";
import {
  gsap,
  useGSAP,
  registerGsap,
  prefersReducedMotion,
  isRichMotionDevice,
} from "@/lib/motion";

/** A single coral bead (decorative). */
export function Bead({ className, staticBead }: { className?: string; staticBead?: boolean }) {
  return (
    <span
      aria-hidden="true"
      data-bead-static={staticBead ? "" : undefined}
      className={`pointer-events-none block h-7 w-8 rounded-[50%] bg-[radial-gradient(circle_at_35%_30%,#ff8a72_0%,#c8322a_45%,#8f1f18_100%)] shadow-[0_8px_18px_-6px_rgb(143_31_24/0.7)] ${className ?? ""}`}
    />
  );
}

/**
 * The thread through the home page (PRD F3, ref 12): one bead travels from the
 * hero through each [data-bead-anchor] to the Join button as you scroll.
 * Desktop/tablet only; phones and reduced motion keep the two static beads.
 */
export function TravellingBead({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const bead = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsap();
      if (prefersReducedMotion() || !isRichMotionDevice()) return;
      const wrap = root.current!;
      const anchors = gsap.utils.toArray<HTMLElement>("[data-bead-anchor]", wrap);
      if (anchors.length < 2) return;

      document.documentElement.classList.add("bead-travel");

      const pos = (el: HTMLElement) => {
        const r = el.getBoundingClientRect();
        const w = wrap.getBoundingClientRect();
        return { x: r.left - w.left + r.width / 2 - 16, y: r.top - w.top + r.height / 2 - 14 };
      };
      // anchors may ask for a corner instead of the centre
      const point = (el: HTMLElement) => {
        const p = pos(el);
        const r = el.getBoundingClientRect();
        if (el.dataset.beadCorner === "tl")
          return { x: p.x - r.width / 2 + 24, y: p.y - r.height / 2 + 24 };
        if (el.dataset.beadCorner === "tr")
          return { x: p.x + r.width / 2 - 24, y: p.y - r.height / 2 + 24 };
        return p;
      };

      gsap.set(bead.current, {
        x: () => point(anchors[0]).x,
        y: () => point(anchors[0]).y,
        autoAlpha: 1,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: anchors[0],
          start: "center 40%",
          endTrigger: anchors[anchors.length - 1],
          end: "center 60%",
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
      for (let i = 1; i < anchors.length; i++) {
        const a = anchors[i];
        const dist = () => Math.abs(point(a).y - point(anchors[i - 1]).y) || 1;
        tl.to(bead.current, {
          x: () => point(a).x,
          y: () => point(a).y,
          rotate: i * 180,
          ease: "sine.inOut",
          duration: dist(),
        });
      }

      return () => document.documentElement.classList.remove("bead-travel");
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative">
      {children}
      <div
        ref={bead}
        className="invisible absolute top-0 left-0 z-[40] hidden md:block"
        style={{ willChange: "transform" }}
      >
        <Bead />
      </div>
    </div>
  );
}
