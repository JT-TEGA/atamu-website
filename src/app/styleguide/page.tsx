import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink, StoryLink } from "@/components/ui/Button";
import { PatternBand } from "@/components/ui/PatternBand";

export const metadata: Metadata = { title: "Styleguide", robots: { index: false } };

const colours = [
  ["cream", "#FFF4EA", "bg-cream"],
  ["ink", "#1F1D1C", "bg-ink"],
  ["teal-950", "#0B3638", "bg-teal-950"],
  ["teal-700", "#0A6F73", "bg-teal-700"],
  ["teal-400", "#55A6A2", "bg-teal-400"],
  ["sky", "#3FB5DD", "bg-sky"],
  ["coral-600", "#C8322A", "bg-coral-600"],
  ["coral-400", "#D95D59", "bg-coral-400"],
  ["coral-200", "#FF8A72", "bg-coral-200"],
] as const;

/** Design tokens at a glance. Visible in development and preview builds only. */
export default function StyleguidePage() {
  if (process.env.VERCEL_ENV === "production") notFound();

  return (
    <div className="container-site space-y-20 py-16">
      <section>
        <p className="kicker text-coral-600">Tokens</p>
        <h1 className="text-h1 mt-4">Styleguide</h1>
      </section>

      <section>
        <h2 className="text-h3 mb-6">Colour</h2>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {colours.map(([name, hex, cls]) => (
            <li key={name} className="border-line overflow-hidden rounded-md border">
              <div className={`${cls} h-24`} />
              <div className="p-3 text-sm">
                <strong>{name}</strong>
                <br />
                {hex}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-6">
        <h2 className="text-h3">Type</h2>
        <p className="kicker text-coral-600">Kicker / label · Barlow Condensed</p>
        <p className="text-h1">H1 Instrument Serif</p>
        <p className="text-h2">
          H2 with <em>italic</em> mix
        </p>
        <p className="text-h3">H3 heading</p>
        <p className="text-body-l max-w-2xl">
          Body large, Manrope. We will provide a platform for the promotion of unity, growth and
          development of the Urhobo Nation.
        </p>
        <p className="max-w-2xl">Body, Manrope 16px / 1.65.</p>
        <p className="font-label text-quote font-semibold uppercase">
          Pull quote, Barlow Condensed
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-h3">Buttons and links</h2>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/join" arrow>
            Coral
          </ButtonLink>
          <ButtonLink href="/join" variant="ink">
            Ink
          </ButtonLink>
          <ButtonLink href="/join" variant="outline">
            Outline
          </ButtonLink>
        </div>
        <StoryLink href="/what-we-do">Read the story</StoryLink>
      </section>

      <section className="on-dark grain text-cream rounded-lg bg-teal-950 p-10">
        <div className="relative z-[2] space-y-6">
          <p className="kicker text-coral-200">Dark chapter</p>
          <p className="text-h2">Cream on teal-950</p>
          <ButtonLink href="/join" variant="outline-light">
            Outline light
          </ButtonLink>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-h3">Pattern bands</h2>
        <PatternBand />
        <div className="bg-teal-950 py-4">
          <PatternBand tone="dark" />
        </div>
      </section>
    </div>
  );
}
