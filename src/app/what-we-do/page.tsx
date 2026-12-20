import type { Metadata } from "next";
import Image from "next/image";
import clsx from "clsx";
import { programmes } from "@/content/programmes";
import { site } from "@/content/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { WhereWeWork } from "@/components/home/WhereWeWork";
import { PatternBand } from "@/components/ui/PatternBand";

export const metadata: Metadata = {
  title: "What We Do",
  description:
    "Annual retreats, a finishing school for young people, free medical outreach, a ₦100m education fund and the Atamu Day lectures.",
};

const listOf = (xs: string[]) =>
  xs.length < 2
    ? (xs[0] ?? "").toLowerCase()
    : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`.toLowerCase();

export default function WhatWeDoPage() {
  return (
    <>
      <PageHeader
        kicker="What we do"
        title={
          <>
            We gather. We teach. <em className="text-teal-700">We heal.</em>
          </>
        }
        intro={`We work for the socio-cultural development of the Urhobo Nation through ${listOf(site.focusAreas)}. Five programmes, run by members, carry that work.`}
      >
        <ul className="flex flex-wrap gap-2">
          {programmes.map((p) => (
            <li key={p.slug}>
              <a
                href={`#${p.slug}`}
                className="border-ink/20 hover:border-coral-600 hover:text-coral-600 inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium transition-colors"
              >
                {p.title}
              </a>
            </li>
          ))}
        </ul>
      </PageHeader>

      {programmes.map((p, i) => {
        const dark = i % 2 === 1;
        return (
          <section
            key={p.slug}
            id={p.slug}
            aria-labelledby={`${p.slug}-title`}
            className={clsx("scroll-mt-24", dark && "on-dark grain text-cream bg-teal-950")}
          >
            <Reveal className="container-site relative z-[2] grid items-center gap-10 py-20 md:grid-cols-12 md:gap-16 md:py-32">
              <div
                data-reveal
                className={clsx(
                  "relative aspect-[4/5] overflow-hidden rounded-lg md:col-span-5",
                  i % 2 === 1 && "md:order-2",
                )}
              >
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="md:col-span-7">
                <p
                  data-reveal
                  className={clsx("kicker", dark ? "text-coral-200" : "text-coral-600")}
                >
                  {String(i + 1).padStart(2, "0")} · {p.label}
                </p>
                <h2 data-reveal id={`${p.slug}-title`} className="text-h2 mt-4">
                  {p.title}
                </h2>
                {p.body.map((para, j) => (
                  <p
                    data-reveal
                    key={j}
                    className={clsx(
                      "text-body-l mt-6 max-w-2xl",
                      dark ? "text-cream/85" : "text-ink-soft",
                    )}
                  >
                    {para}
                  </p>
                ))}
                {p.stats && (
                  <dl data-reveal className="mt-10 flex flex-wrap gap-10">
                    {p.stats.map((s) => (
                      <div key={s.label}>
                        <dt className={clsx("kicker", dark ? "text-cream/60" : "text-ink-soft")}>
                          {s.label}
                        </dt>
                        <dd className="font-display text-h2">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <div data-reveal className="mt-10 flex flex-wrap gap-3">
                  {p.partnerInterest && (
                    <ButtonLink href={`/partner?interest=${p.partnerInterest}`} arrow>
                      Support this programme
                    </ButtonLink>
                  )}
                  <ButtonLink href="/join" variant={dark ? "outline-light" : "outline"}>
                    Join Atamu
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          </section>
        );
      })}

      <PatternBand />
      <WhereWeWork />
    </>
  );
}
