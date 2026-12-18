import { chapters } from "@/content/history";
import { AtamuBook } from "@/components/book/AtamuBook";
import { Reveal } from "@/components/ui/Reveal";
import { StoryLink } from "@/components/ui/Button";

/** Home: first chapters of the Atamu Book (PRD AC6.7). Full book on /our-story. */
export function BookPreview() {
  return (
    <section aria-labelledby="book-title" className="bg-cream py-24 md:py-32">
      <Reveal className="container-site mb-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p data-reveal className="kicker text-coral-600">
            Our story
          </p>
          <h2 data-reveal id="book-title" className="text-h2 mt-4 max-w-[14ch]">
            Thirty-five years, <em className="text-teal-700">page by page.</em>
          </h2>
        </div>
        <div data-reveal>
          <StoryLink href="/our-story">Read the full story</StoryLink>
        </div>
      </Reveal>
      <div className="container-site">
        <AtamuBook chapters={chapters.slice(0, 3)} />
      </div>
    </section>
  );
}
