import { exco } from "@/content/people";
import { Portrait } from "@/components/people/ExcoWall";
import { Reveal } from "@/components/ui/Reveal";
import { StoryLink } from "@/components/ui/Button";

/** Home: Executive Committee wordmark, the committee's portraits and links (PRD AC10.5). */
export function ExcoTeaser() {
  const president = exco[0];
  if (!president) return null;
  return (
    <section aria-labelledby="exco-title" className="container-site py-24 md:py-32">
      <Reveal>
        <p data-reveal className="kicker text-coral-600">
          Leadership
        </p>
        <h2
          data-reveal
          id="exco-title"
          className="font-display text-coral-600 mt-4 text-[clamp(3rem,9vw,8.5rem)] leading-[0.88] tracking-[-0.02em]"
        >
          Executive <em className="text-teal-700">Committee</em>
        </h2>
      </Reveal>

      <Reveal className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12 lg:items-end">
        <ul
          data-reveal
          aria-label="Members of the Executive Committee"
          className="grid grid-cols-4 gap-2 sm:gap-3 lg:col-span-7"
        >
          {exco.map((p) => (
            <li key={p.name} title={`${p.name}, ${p.role}${p.honour ? `, ${p.honour}` : ""}`}>
              <Portrait person={p} />
              <span className="sr-only">
                {p.name}, {p.role}
              </span>
            </li>
          ))}
        </ul>
        <div className="lg:col-span-5">
          <p data-reveal className="text-h3">
            Led by {president.name}, {president.role}, and a committee of {exco.length}.
          </p>
          <p data-reveal className="text-ink-soft mt-4">
            Elected by members, accountable to members. Meet the people who carry the club today,
            and the founders who started it.
          </p>
          <div data-reveal className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
            <StoryLink href="/leadership">Meet the leadership</StoryLink>
            <StoryLink href="/members">See our members</StoryLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
