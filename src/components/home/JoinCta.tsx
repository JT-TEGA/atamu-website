import { site } from "@/content/site";
import { whatsappLink } from "@/lib/nav";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PatternBand } from "@/components/ui/PatternBand";
import { Bead } from "./TravellingBead";

/** Closing call to action. The travelling bead (M3) lands on the Join button. */
export function JoinCta() {
  return (
    <section
      data-track-location="home-join-cta"
      aria-labelledby="join-cta-title"
      className="pb-24 md:pb-32"
    >
      <PatternBand />
      <Reveal className="container-site pt-20 text-center md:pt-32">
        <div
          data-reveal
          data-bead-anchor="join"
          className="mx-auto mb-6 flex h-8 w-8 items-center justify-center"
        >
          <Bead staticBead />
        </div>
        <p data-reveal className="kicker text-coral-600">
          Membership
        </p>
        <h2 data-reveal id="join-cta-title" className="text-h1 mx-auto mt-6 max-w-[14ch]">
          Write the next chapter <em className="text-teal-700">with us.</em>
        </h2>
        <p data-reveal className="text-body-l text-ink-soft mx-auto mt-8 max-w-xl">
          If you&apos;re Urhobo, ambitious and ready to give back, there&apos;s a seat for you at
          Atamu. Tell us about yourself and we&apos;ll be in touch.
        </p>
        <div data-reveal className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/join" arrow>
            Join Atamu
          </ButtonLink>
          <ButtonLink
            href={whatsappLink(
              site.contact.whatsapp,
              "Hello Atamu, I'd like to know more about joining.",
            )}
            external
            variant="outline"
          >
            Ask on WhatsApp
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
