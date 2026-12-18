import { exco } from "@/content/people";
import { Portrait } from "@/components/people/ExcoWall";
import { Reveal } from "@/components/ui/Reveal";
import { StoryLink } from "@/components/ui/Button";

/** Home: EXCO wordmark + President (PRD AC10.5). */
export function ExcoTeaser() {
  const president = exco[0];
  if (!president) return null;
  return (
    <section aria-labelledby="exco-title" className="container-site py-24 md:py-32">
      <Reveal className="grid items-end gap-10 md:grid-cols-12">
        <div className="relative md:col-span-8">
          <p
            aria-hidden="true"
            data-reveal
            className="font-display text-coral-600 text-[clamp(7rem,26vw,22rem)] leading-[0.8] tracking-[-0.03em] select-none"
          >
            EXCO
          </p>
          <div
            data-reveal
            className="absolute right-0 bottom-0 w-[22%] min-w-24 md:translate-x-[40%]"
          >
            <Portrait person={president} />
          </div>
        </div>
        <div className="md:col-span-4">
          <p data-reveal className="kicker text-coral-600">
            Leadership
          </p>
          <h2 data-reveal id="exco-title" className="text-h3 mt-3">
            Led by {president.name}, {president.role}, and an executive of eight.
          </h2>
          <p data-reveal className="text-ink-soft mt-4">
            Elected by members, accountable to members. Meet the people who carry the club today,
            and the founders who started it.
          </p>
          <div data-reveal className="mt-6">
            <StoryLink href="/leadership">Meet the leadership</StoryLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
