"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, registerGsap } from "@/lib/motion";

type Props = {
  children: React.ReactNode;
  as?: React.ElementType;
  className?: string;
  /** Stagger direct children marked with data-reveal instead of the wrapper itself. */
  stagger?: number;
  delay?: number;
  y?: number;
};

/**
 * The quiet default reveal (PRD §8 motion rule 1): opacity 0→1, y 24→0.
 * Children carrying `data-reveal` are hidden by CSS only when JS + motion are
 * on, so content is always visible without JS or with reduced motion.
 */
export function Reveal({
  children,
  as: Tag = "div",
  className,
  stagger = 0.1,
  delay = 0,
  y = 24,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const el = ref.current;
      if (!el) return;
      const targets = el.querySelectorAll<HTMLElement>("[data-reveal]");
      const items = targets.length ? Array.from(targets) : [el];
      if (prefersReducedMotion()) {
        gsap.set(items, { opacity: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        items,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay,
          stagger,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        },
      );
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
