import { HomeHero } from "@/components/home/HomeHero";
import { WhatWeDo } from "@/components/home/WhatWeDo";
import { DarkChapter } from "@/components/home/DarkChapter";
import { BookPreview } from "@/components/home/BookPreview";
import { WhereWeWork } from "@/components/home/WhereWeWork";
import { RetreatCountdown } from "@/components/home/RetreatCountdown";
import { Voices } from "@/components/home/Voices";
import { ExcoTeaser } from "@/components/home/ExcoTeaser";
import { JoinCta } from "@/components/home/JoinCta";
import { TravellingBead } from "@/components/home/TravellingBead";

/** Home, scroll by scroll (docs/DESIGN-DIRECTION.md). */
export default function HomePage() {
  return (
    <TravellingBead>
      <HomeHero />
      <WhatWeDo />
      <DarkChapter link={{ href: "/our-story", label: "Read our story" }} />
      <BookPreview />
      <WhereWeWork />
      <RetreatCountdown />
      <Voices />
      <ExcoTeaser />
      <JoinCta />
    </TravellingBead>
  );
}
