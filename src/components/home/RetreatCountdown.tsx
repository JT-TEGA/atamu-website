import { featuredEvent } from "@/content/events";
import { FlipCountdown } from "@/components/events/FlipCountdown";
import { PatternBand } from "@/components/ui/PatternBand";

/** Home section: next retreat (PRD F8, ref 08) inside a dark chapter. */
export function RetreatCountdown() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return (
    <section aria-labelledby="countdown-title" className="on-dark grain text-cream bg-teal-950">
      <PatternBand tone="dark" />
      <div className="container-site relative z-[2] py-24 text-center md:py-32">
        <p className="kicker text-coral-200">Next gathering</p>
        <h2 id="countdown-title" className="text-h2 mx-auto mt-4 mb-12 max-w-[18ch]">
          {featuredEvent ? featuredEvent.title : "The next retreat"}
        </h2>
        <FlipCountdown event={featuredEvent} siteUrl={siteUrl} />
      </div>
    </section>
  );
}
