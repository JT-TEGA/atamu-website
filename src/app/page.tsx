import { programmes } from "@/content/programmes";
import { voices } from "@/content/voices";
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
import { site } from "@/content/site";
import { siteUrl } from "@/lib/url";

const ngoJsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: site.name,
  alternateName: "Atamu",
  slogan: site.tagline,
  description: site.mission,
  foundingDate: "1991",
  foundingLocation: { "@type": "Place", name: "Lagos, Nigeria" },
  url: siteUrl,
  logo: `${siteUrl}/brand/atamu-logo.png`,
  email: site.contact.email,
  telephone: site.contact.phoneHref,
  sameAs: [site.socials.youtube, site.socials.facebook],
};

/** Home, scroll by scroll (docs/DESIGN-DIRECTION.md). */
const realVoices = voices.filter((v) => !v.placeholder);

export default function HomePage() {
  return (
    <TravellingBead>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ngoJsonLd).replace(/</g, "\\u003c") }}
      />
      <HomeHero
        name={site.name}
        foundedYear={site.foundedYear}
        pillars={site.pillars}
        links={programmes.map((p) => ({ href: `/what-we-do#${p.slug}`, label: p.title }))}
      />
      <WhatWeDo />
      <DarkChapter link={{ href: "/our-story", label: "Read our story" }} />
      <BookPreview />
      <WhereWeWork />
      <RetreatCountdown />
      {/* Member quotes show only once real ones are in src/content/voices.ts (placeholder: false) */}
      {realVoices.length > 0 && <Voices voices={realVoices} />}
      <ExcoTeaser />
      <JoinCta />
    </TravellingBead>
  );
}
