import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/**
 * M1 placeholder Home: proves tokens, fonts, layout and the reveal system.
 * The full story-led Home is built in M2/M3 (PRD F2–F10).
 */
export default function HomePage() {
  return (
    <>
      <section className="container-site py-20 md:py-32">
        <Reveal>
          <p data-reveal className="kicker text-coral-600">
            {site.name} · Estd {site.foundedYear}
          </p>
          <h1 data-reveal className="text-h1 mt-6 max-w-[12ch]">
            Unity <em className="text-teal-700">&amp;</em> Progress.
          </h1>
          <p data-reveal className="text-body-l text-ink-soft mt-8 max-w-xl">
            {site.mission}
          </p>
          <div data-reveal className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/join" arrow>
              Join Atamu
            </ButtonLink>
            <ButtonLink href="/our-story" variant="outline">
              Our story
            </ButtonLink>
          </div>
        </Reveal>
      </section>
    </>
  );
}
