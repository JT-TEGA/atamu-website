import type { Metadata } from "next";
import { site } from "@/content/site";
import { chapters } from "@/content/history";
import { founders } from "@/content/people";
import { PageHeader } from "@/components/ui/PageHeader";
import { AtamuBook } from "@/components/book/AtamuBook";
import { DarkChapter } from "@/components/home/DarkChapter";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { PatternBand } from "@/components/ui/PatternBand";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Founded in Lagos in 1991 by four young Urhobo professionals, Atamu has spent 35 years building unity and progress for the Urhobo Nation.",
};

export default function OurStoryPage() {
  return (
    <>
      <PageHeader
        kicker="Our story"
        title={
          <>
            Thirty-five years of <em className="text-teal-700">Unity &amp; Progress.</em>
          </>
        }
        intro="Atamu began in 1991 as a club for young Urhobo professionals in Lagos: apolitical, ambitious and loyal to home. This is our story so far."
      />

      <section aria-labelledby="book-title" className="container-site pb-24">
        <h2 id="book-title" className="sr-only">
          The Atamu Book
        </h2>
        <AtamuBook chapters={chapters} />
      </section>

      <DarkChapter
        top="Unity"
        bottom="Progress"
        caption="The two words on our emblem: clasped hands, coral beads, and a promise to each other."
      />

      <section aria-labelledby="vm-title" className="container-site py-24 md:py-32">
        <h2 id="vm-title" className="sr-only">
          Vision, mission and values
        </h2>
        <Reveal className="grid gap-12 md:grid-cols-2">
          <div data-reveal>
            <p className="kicker text-coral-600">Our vision</p>
            <p className="font-display text-h3 mt-4">{site.vision}</p>
          </div>
          <div data-reveal>
            <p className="kicker text-coral-600">Our mission</p>
            <p className="font-display text-h3 mt-4">{site.mission}</p>
          </div>
        </Reveal>
        <Reveal className="mt-20">
          <p data-reveal className="kicker text-coral-600">
            How we do it
          </p>
          <p data-reveal className="text-body-l text-ink-soft mt-4 max-w-2xl">
            {site.aims}
          </p>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-lg sm:grid-cols-2 lg:grid-cols-4">
            {site.focusAreas.map((f, i) => (
              <li data-reveal key={f} className="bg-cream-deep p-6">
                <span className="font-label text-coral-600 text-sm tracking-widest">0{i + 1}</span>
                <span className="font-display text-h3 mt-3 block">{f}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="mt-20">
          <p data-reveal className="kicker text-coral-600">
            What we stand for
          </p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {site.values.map((v) => (
              <li
                data-reveal
                key={v}
                className="border-ink/20 font-label rounded-full border px-5 py-2 text-lg font-semibold tracking-wide uppercase"
              >
                {v}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <PatternBand />

      <section aria-labelledby="founders-title" className="container-site py-24 md:py-32">
        <Reveal className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p data-reveal className="kicker text-coral-600">
              1991
            </p>
            <h2 data-reveal id="founders-title" className="text-h2 mt-4">
              The founders
            </h2>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 md:col-span-7">
            {founders.map((f) => (
              <li data-reveal key={f.name} className="border-line border-t pt-4">
                <p className="font-display text-h3">{f.name}</p>
                <p className="kicker text-ink-soft mt-1">{f.role}</p>
              </li>
            ))}
          </ul>
        </Reveal>
        <div className="mt-20 text-center">
          <ButtonLink href="/join" arrow>
            Write the next chapter with us
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
