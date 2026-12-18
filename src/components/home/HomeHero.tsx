"use client";

import Image from "next/image";
import { useRef } from "react";
import { site } from "@/content/site";
import { img } from "@/content/images";
import { ButtonLink } from "@/components/ui/Button";
import { Bead } from "./TravellingBead";
import { gsap, useGSAP, prefersReducedMotion, registerGsap } from "@/lib/motion";

const hero = img("hero");

/**
 * Home hero (PRD F2, ref 02 + 07): a rounded card floating on a dark teal
 * backdrop. The photo breaks out of the card's top edge on desktop.
 */
export function HomeHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsap();
      if (prefersReducedMotion()) {
        gsap.set("[data-hero]", { opacity: 1, y: 0, yPercent: 0, scale: 1 });
        return;
      }
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo("[data-hero='card']", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9 })
        .fromTo(
          "[data-hero='photo']",
          { opacity: 0, scale: 1.06 },
          { opacity: 1, scale: 1, duration: 1.1 },
          "<0.1",
        )
        .fromTo(
          "[data-hero='kicker']",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5 },
          "<0.2",
        )
        .fromTo(
          "[data-hero='word']",
          { opacity: 0, yPercent: 110 },
          { opacity: 1, yPercent: 0, duration: 0.8, stagger: 0.09 },
          "<0.1",
        )
        .fromTo(
          "[data-hero='rest']",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 },
          "<0.35",
        );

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
          data-reveal
          className="shadow-float relative grid overflow-visible rounded-lg bg-[radial-gradient(120%_120%_at_0%_0%,#0e4446_0%,#0b3638_45%,#6a2a22_100%)] md:grid-cols-12"
        >
          {/* Copy */}
          <div className="text-cream relative z-[3] flex flex-col justify-between gap-10 p-6 pt-8 sm:p-10 md:col-span-7 md:p-14 lg:p-16">
            <div>
              <p data-hero="kicker" data-reveal className="kicker text-coral-200">
                {site.name} · Estd {site.foundedYear}
              </p>
              <h1 id="hero-title" className="text-h1 mt-6">
                {words.map((w, i) => (
                  <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                    <span
                      data-hero="word"
                      data-reveal
                      className={w === "&" ? "text-coral-200 inline-block italic" : "inline-block"}
                    >
                      {w}
                    </span>
                    {i < words.length - 1 && "\u00a0"}
                  </span>
                ))}
              </h1>
              <p data-hero="rest" data-reveal className="text-body-l text-cream/85 mt-6 max-w-md">
                Urhobo professionals in Lagos and beyond, coming together since 1991 to grow, give
                back and keep our culture alive.
              </p>
              <div data-hero="rest" data-reveal className="mt-8 flex flex-wrap gap-3">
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
              data-reveal
              aria-label="Our mission"
              className="border-line-light grid grid-cols-3 gap-4 border-t pt-5"
            >
              {site.pillars.map((p, i) => (
                <li key={p}>
                  <span className="font-label text-coral-200 block text-sm">#0{i + 1}</span>
                  <span className="text-cream text-[0.8rem] font-medium break-words sm:text-base">
                    {p}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Photo: breaks out of the top of the card on desktop */}
          <div className="relative min-h-[22rem] md:col-span-5 md:-mt-16 md:min-h-0">
            <div
              data-hero="photo"
              data-reveal
              className="absolute inset-0 overflow-hidden rounded-b-lg md:rounded-tl-lg md:rounded-tr-lg md:rounded-bl-none"
            >
              <div data-hero="photo-inner" className="absolute inset-x-0 -inset-y-[6%]">
                <Image
                  src={hero.src}
                  alt={hero.alt}
                  fill
                  priority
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
