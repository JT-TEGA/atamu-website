import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { PatternBand } from "@/components/ui/PatternBand";

export const metadata: Metadata = { title: "Page not found" };

/** Branded 404 (PRD AC19.1). */
export default function NotFound() {
  return (
    <section className="container-site flex min-h-[70svh] flex-col justify-center py-24">
      <p className="kicker text-coral-600">404</p>
      <h1 className="text-h1 mt-6 max-w-[14ch]">
        This page <em className="text-teal-700">wandered off.</em>
      </h1>
      <p className="text-body-l text-ink-soft mt-8 max-w-xl">
        It may have moved, or the link may be wrong. Let&apos;s get you back home.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/" arrow>
          Back home
        </ButtonLink>
        <ButtonLink href="/join" variant="outline">
          Join Atamu
        </ButtonLink>
      </div>
      <PatternBand className="mt-20" />
    </section>
  );
}
