"use client";

import Image from "next/image";
import { useRef } from "react";
import { img } from "@/content/images";
import { gsap, useGSAP, prefersReducedMotion, registerGsap } from "@/lib/motion";
import { StoryLink } from "@/components/ui/Button";

const photo = img("chapter");

/**
 * Full-bleed dark chapter (PRD F5, ref 06): giant cream words top and bottom
 * over a dim image; the words drift apart as you scroll.
 */
export function DarkChapter({
  top = "Atamu",
  bottom = "Erhuvwu",
  caption = (
    <>
      <span lang="urh">“Atamuoooo! Erhuvwu!”</span>: the call and answer members have shared since
      1991.
    </>
  ),
  link,
}: {
  top?: string;
  bottom?: string;
  caption?: React.ReactNode;
  link?: { href: string; label: string };
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsap();
      if (prefersReducedMotion()) return;
      const st = { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true };
      gsap.fromTo(
        "[data-word='top']",
        { yPercent: 12 },
        { yPercent: -6, ease: "none", scrollTrigger: st },
      );
      gsap.fromTo(
        "[data-word='bottom']",
        { yPercent: -12 },
        { yPercent: 6, ease: "none", scrollTrigger: st },
      );
      gsap.fromTo("[data-photo]", { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: st });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-label={`${top} ${bottom}`}
      className="on-dark grain text-cream relative flex min-h-[calc(100svh-5rem)] flex-col justify-between overflow-hidden bg-teal-950 py-10 md:min-h-[calc(100svh-6rem)] md:py-14"
    >
      <div data-photo className="absolute inset-0">
        <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-cover" />
      </div>
      {/* Scrim keeps cream text ≥ 4.5:1 */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(11_54_56/0.82)_0%,rgb(11_54_56/0.35)_40%,rgb(11_54_56/0.35)_60%,rgb(11_54_56/0.85)_100%)]" />

      <p
        data-word="top"
        aria-hidden="true"
        className="font-display text-cream relative z-[2] px-4 text-center text-[clamp(3.5rem,17.5vw,19rem)] leading-[0.9] tracking-[-0.02em] uppercase"
      >
        {top}
      </p>

      <div className="container-site relative z-[2] flex flex-col items-center gap-6 py-8 text-center">
        <p className="text-body-l text-cream/90 max-w-md">{caption}</p>
        {link && (
          <StoryLink href={link.href} light>
            {link.label}
          </StoryLink>
        )}
      </div>

      <p
        data-word="bottom"
        aria-hidden="true"
        lang={bottom === "Erhuvwu" ? "urh" : undefined}
        className="font-display text-cream relative z-[2] px-4 text-center text-[clamp(3.5rem,17.5vw,19rem)] leading-[0.9] tracking-[-0.02em] uppercase"
      >
        {bottom}
      </p>
    </section>
  );
}
