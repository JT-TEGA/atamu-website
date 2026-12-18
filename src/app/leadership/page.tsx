import type { Metadata } from "next";
import { exco, founders, pastPresidents, patrons } from "@/content/people";
import type { Person } from "@/content/schema";
import { PageHeader } from "@/components/ui/PageHeader";
import { ExcoWall } from "@/components/people/ExcoWall";
import { Reveal } from "@/components/ui/Reveal";
import { PatternBand } from "@/components/ui/PatternBand";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "Meet the executive committee of the Atamu Social Club of Nigeria, plus the founders who started it in 1991, our past presidents and our patrons.",
};

function NameList({ id, title, people }: { id: string; title: string; people: Person[] }) {
  return (
    <section aria-labelledby={id} className="grid gap-8 md:grid-cols-12">
      <h2 id={id} className="text-h2 md:col-span-4">
        {title}
      </h2>
      <Reveal as="ul" className="grid gap-x-8 gap-y-6 sm:grid-cols-2 md:col-span-8">
        {people.map((p, i) => (
          <li data-reveal key={`${p.name}-${i}`} className="border-line border-t pt-4">
            <p className="font-display text-h3">{p.name}</p>
            <p className="kicker text-ink-soft mt-1">
              {p.role}
              {p.term ? ` · ${p.term}` : ""}
            </p>
          </li>
        ))}
      </Reveal>
    </section>
  );
}

export default function LeadershipPage() {
  return (
    <>
      <PageHeader
        kicker="Leadership"
        title={
          <>
            The people who <em className="text-teal-700">carry the club.</em>
          </>
        }
        intro="Elected by members, accountable to members. Our executive committee serves a term, then hands over: succession is one of our values."
      />

      <section aria-label="Executive committee" className="container-site pb-24 md:pb-32">
        {exco.length ? (
          <ExcoWall exco={exco} />
        ) : (
          <p className="text-h3">Leadership update coming soon.</p>
        )}
      </section>

      <PatternBand />

      <div className="container-site space-y-24 py-24 md:py-32">
        <NameList id="founders" title="Founders, 1991" people={founders} />
        <NameList id="past-presidents" title="Past presidents" people={pastPresidents} />
        <NameList id="patrons" title="Patrons" people={patrons} />
      </div>
    </>
  );
}
