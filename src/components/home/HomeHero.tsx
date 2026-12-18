"use client";

import Image from "next/image";
import { useRef } from "react";
import { img } from "@/content/images";
import { ButtonLink } from "@/components/ui/Button";
import { Bead } from "./TravellingBead";
import { gsap, useGSAP, prefersReducedMotion, registerGsap } from "@/lib/motion";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

const hero = img("hero");

/**
 * Home hero (PRD F2, ref 02 + 07): a rounded card floating on a dark teal
 * backdrop. The photo breaks out of the card's top edge on desktop.
 */
export function HomeHero({
  name,
  foundedYear,
  pillars,
}: {
  name: string;
  foundedYear: number;
  pillars: string[];
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsap();
      // The entrance is pure CSS (.anim-*), so text paints without waiting for
      // JavaScript (faster LCP). GSAP only adds the scroll parallax.
      if (prefersReducedMotion()) return;

      // Gentle parallax on the photo as the hero scrolls away.
      gsap.to("[data-hero='photo-inner']", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: root },
  );

  const words = ["Unity", "&", "Progress."];

  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      className="on-dark grain relative bg-teal-950 pt-10 pb-10 md:pt-24 md:pb-16"
    >
      <div className="container-site relative z-[2]">
        <div
          data-hero="card"
          className="anim-rise shadow-float relative grid overflow-visible rounded-lg bg-[radial-gradient(120%_120%_at_0%_0%,#0e4446_0%,#0b3638_45%,#6a2a22_100%)] md:grid-cols-12"
        >
          {/* Copy */}
          <div className="text-cream relative z-[3] flex flex-col justify-between gap-8 p-6 pt-7 sm:gap-10 sm:p-10 md:col-span-7 md:p-14 lg:p-16">
            <div>
              <p data-hero="kicker" style={d(250)} className="anim-rise kicker text-coral-200">
                {name} · Estd {foundedYear}
              </p>
              <h1 id="hero-title" className="text-h1 mt-6">
                {words.map((w, i) => (
                  <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                    <span
                      data-hero="word"
                      style={d(300 + i * 90)}
                      className={
                        w === "&"
                          ? "anim-word text-coral-200 inline-block italic"
                          : "anim-word inline-block"
                      }
                    >
                      {w}
                    </span>
                    {i < words.length - 1 && "\u00a0"}
                  </span>
                ))}
              </h1>
              <p
                data-hero="rest"
                style={d(450)}
                className="anim-rise text-body-l text-cream/85 mt-6 max-w-md"
              >
                Urhobo professionals in Lagos and beyond, coming together since 1991 to grow, give
                back and keep our culture alive.
              </p>
              <div data-hero="rest" style={d(530)} className="anim-rise mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/join" arrow>
                  Join Atamu
                </ButtonLink>
                <ButtonLink href="/our-story" variant="outline-light">
                  Our story
                </ButtonLink>
              </div>
            </div>

            {/* Mission strip (#01 #02 #03) */}
            <ol
              data-hero="rest"
              style={d(610)}
              aria-label="Our mission"
              className="anim-rise border-line-light grid grid-cols-[auto_auto_auto] justify-between gap-3 border-t pt-5 sm:grid-cols-3 sm:justify-normal sm:gap-4"
            >
              {pillars.map((p, i) => (
                <li key={p}>
                  <span className="font-label text-coral-200 block text-sm">#0{i + 1}</span>
                  <span className="text-cream text-[0.8rem] font-medium sm:text-base">{p}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Photo: breaks out of the top of the card on desktop */}
          <div className="relative min-h-[10rem] sm:min-h-[22rem] md:col-span-5 md:-mt-16 md:min-h-0">
            <div
              data-hero="photo"
              style={d(100)}
              className="anim-photo absolute inset-0 overflow-hidden rounded-b-lg md:rounded-tl-lg md:rounded-tr-lg md:rounded-bl-none"
            >
              <div data-hero="photo-inner" className="absolute inset-x-0 -inset-y-[6%]">
                <Image
                  src={hero.src}
                  alt={hero.alt}
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(min-width: 768px) 42vw, 100vw"
                  className="object-cover object-[50%_35%]"
                />
              </div>
              <span
                data-bead-anchor="hero"
                data-bead-corner="tl"
                className="absolute inset-0"
                aria-hidden="true"
              />
              <Bead staticBead className="absolute top-5 left-5 z-[2]" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b3638]/50 via-transparent to-transparent md:bg-gradient-to-r md:from-[#0b3638]/40" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
