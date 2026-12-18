import { HomeHero } from "@/components/home/HomeHero";
import { WhatWeDo } from "@/components/home/WhatWeDo";
import { DarkChapter } from "@/components/home/DarkChapter";
import { Voices } from "@/components/home/Voices";
import { JoinCta } from "@/components/home/JoinCta";

/**
 * Home, scroll by scroll (DESIGN-DIRECTION.md). M3 adds: Atamu Book preview,
 * Urhoboland map, retreat countdown, EXCO teaser and the travelling bead.
 */
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <WhatWeDo />
      <DarkChapter link={{ href: "/our-story", label: "Read our story" }} />
      <Voices />
      <JoinCta />
    </>
  );
}
