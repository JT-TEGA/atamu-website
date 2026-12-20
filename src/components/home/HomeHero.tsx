"use client";

import Image from "next/image";
import { useRef } from "react";
import { img } from "@/content/images";
import { ButtonLink } from "@/components/ui/Button";
import { Bead } from "./TravellingBead";
import { gsap, useGSAP, prefersReducedMotion, registerGsap } from "@/lib/motion";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

const hero = img("heroWide");

/**
 * Home hero (PRD F2, Tega's ref "Rawables", 20 Dec): one full-bleed card with
 * the photo as the background, the subject in the middle and a split headline
 * either side: condensed caps paired with italic serif.
 */
export function HomeHero({
  name,
  foundedYear,
  pillars,
  links,
}: {
  name: string;
  foundedYear: number;
  pillars: string[];
  links: { href: string; label: string }[];
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsap();
      // The entrance is pure CSS (.anim-*), so text paints without waiting for
      // JavaScript (faster LCP). GSAP only adds the scroll parallax.
      if (prefersReducedMotion()) return;
      gsap.to("[data-hero='photo-inner']", {
        yPercent: 6,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: root },
  );

  const caps = "font-label block font-bold uppercase leading-[0.8] tracking-[-0.01em]";
  const serif = "font-display block italic font-normal normal-case leading-[0.9]";
  const big = "text-[clamp(4.25rem,12vw,11.5rem)]";
  const script = "text-[clamp(3rem,7.5vw,7.5rem)]";

  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      className="on-dark relative bg-teal-950 px-3 pt-3 pb-6 sm:px-5 sm:pt-5 md:pb-10"
    >
      <div
        data-hero="card"
        className="anim-rise shadow-float relative mx-auto flex min-h-[calc(100svh-6.5rem)] max-w-[1600px] flex-col overflow-hidden rounded-lg md:min-h-[min(calc(100svh-8rem),860px)]"
      >
        {/* Photo: the whole background, shifted so the subject sits in the middle */}
        <div
          data-hero="photo"
          style={d(0)}
          className="anim-photo absolute inset-0"
          aria-hidden="false"
        >
          <div data-hero="photo-inner" className="absolute inset-x-0 -inset-y-[4%]">
            <Image
              src={hero.src}
              alt={hero.alt}
              fill
              preload
              fetchPriority="high"
              sizes="100vw"
              className="object-cover object-[50%_40%]"
            />
          </div>
          {/* Brand tint + edge shading so white type stays readable */}
          <div className="absolute inset-0 bg-teal-950/25 mix-blend-multiply" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(11_54_56/0.78)_0%,rgb(11_54_56/0.15)_42%,rgb(11_54_56/0.15)_58%,rgb(11_54_56/0.7)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(11_54_56/0.55)_0%,transparent_30%,transparent_55%,rgb(11_54_56/0.92)_100%)]" />
        </div>

        <span
          data-bead-anchor="hero"
          className="absolute top-5 right-5 size-8 md:top-8 md:right-auto md:left-8"
          aria-hidden="true"
        />
        <Bead staticBead className="absolute top-5 right-5 z-[3] md:top-7 md:right-7" />

        {/* Kicker */}
        <p
          data-hero="kicker"
          style={d(200)}
          className="anim-rise kicker text-coral-200 relative z-[2] px-6 pt-7 sm:px-10 md:px-14 md:pt-10"
        >
          {name} · Estd {foundedYear}
        </p>

        {/* Split headline */}
        <h1
          id="hero-title"
          className="text-cream relative z-[2] mt-6 flex flex-1 flex-col px-6 sm:px-10 md:mt-0 md:grid md:grid-cols-2 md:items-center md:px-14"
        >
          <span className="block overflow-hidden">
            <span data-hero="word" style={d(250)} className={`anim-word ${caps} ${big}`}>
              Unity
            </span>
            <span
              data-hero="word"
              style={d(340)}
              className={`anim-word text-coral-200 ${serif} ${script} -mt-[0.05em] pl-[0.08em]`}
            >
              &amp;
            </span>
          </span>
          <span className="mt-4 block overflow-hidden md:mt-[18%] md:text-right">
            <span data-hero="word" style={d(430)} className={`anim-word ${caps} ${big}`}>
              Progress.
            </span>
            <span
              data-hero="word"
              aria-hidden="true"
              style={d(520)}
              className={`anim-word ${serif} ${script} -mt-[0.08em] md:pr-[0.05em]`}
            >
              since {foundedYear}
            </span>
          </span>
        </h1>

        {/* Bottom: intro + CTAs (left), mission list (right) */}
        <div className="relative z-[2] grid gap-8 px-6 pt-8 pb-6 sm:px-10 md:grid-cols-2 md:items-end md:px-14 md:pb-8">
          <div data-hero="rest" style={d(560)} className="anim-rise">
            <p className="text-cream max-w-sm text-sm font-semibold tracking-[0.08em] uppercase">
              Urhobo professionals in Lagos and beyond.
            </p>
            <p className="text-cream/80 mt-2 max-w-sm text-sm leading-relaxed">
              Coming together since {foundedYear} to grow, give back and keep our culture alive.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/join" arrow>
                Join Atamu
              </ButtonLink>
              <ButtonLink href="/our-story" variant="outline-light">
                Our story
              </ButtonLink>
            </div>
          </div>

          <ol
            data-hero="rest"
            style={d(640)}
            aria-label="Our mission"
            className="anim-rise grid grid-cols-3 gap-3 md:ml-auto md:w-64 md:grid-cols-1 md:gap-0"
          >
            {pillars.map((p, i) => (
              <li
                key={p}
                className="border-line-light flex flex-col gap-1 border-t pt-2 md:flex-row md:items-baseline md:gap-3 md:border-t-0 md:border-b md:py-2.5"
              >
                <span className="font-label text-coral-200 text-sm">#0{i + 1}</span>
                <span className="text-cream font-label text-[0.78rem] font-semibold tracking-[0.08em] uppercase sm:text-sm sm:tracking-[0.12em]">
                  {p}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* Bottom strip: what we do */}
        <nav
          aria-label="Our programmes"
          data-hero="rest"
          style={d(720)}
          className="anim-rise border-line-light relative z-[2] mx-6 hidden items-center gap-6 border-t py-4 sm:mx-10 md:mx-14 md:flex"
        >
          <span className="font-label text-cream text-xs font-semibold tracking-[0.18em] uppercase">
            What we do
          </span>
          <ul className="flex flex-1 items-center justify-between gap-4">
            {links.map((l) => (
              <li key={l.href} className="flex items-center gap-4">
                <span aria-hidden="true" className="text-cream/30">
                  |
                </span>
                <a
                  href={l.href}
                  className="font-label text-coral-200 hover:text-cream text-xs font-semibold tracking-[0.18em] uppercase transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
