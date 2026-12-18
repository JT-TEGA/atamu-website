import { homeProgrammes } from "@/content/programmes";
import { Reveal } from "@/components/ui/Reveal";
import { StoryLink } from "@/components/ui/Button";
import { StoryCard } from "./StoryCard";

/** Home "What we do" (PRD F4, ref 01). */
export function WhatWeDo() {
  return (
    <section aria-labelledby="wwd-title" className="container-site py-24 md:py-40">
      <Reveal className="grid gap-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p data-reveal className="kicker text-coral-600">
            What we do
          </p>
          <h2 data-reveal id="wwd-title" className="text-h2 mt-4 max-w-[16ch]">
            We gather. We teach. <em className="text-teal-700">We heal.</em>
          </h2>
        </div>
        <div className="md:col-span-4">
          <p data-reveal className="text-ink-soft max-w-sm">
            Atamu is more than a social club. For over three decades, members have put their time,
            skills and money into the people of Urhoboland.
          </p>
          <div data-reveal className="mt-6">
            <StoryLink href="/what-we-do">All programmes</StoryLink>
          </div>
        </div>
      </Reveal>

      <Reveal
        className="mt-14 grid gap-12 sm:grid-cols-2 md:mt-20 lg:grid-cols-3 lg:gap-8"
        stagger={0.12}
      >
        {homeProgrammes.map((p) => (
          <StoryCard key={p.slug} programme={p} />
        ))}
      </Reveal>
    </section>
  );
}
