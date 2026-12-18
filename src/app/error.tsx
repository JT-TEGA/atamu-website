"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";

/** Branded route error (PRD AC19.2). */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="container-site flex min-h-[70svh] flex-col justify-center py-24">
      <p className="kicker text-coral-600">Something went wrong</p>
      <h1 className="text-h1 mt-6 max-w-[14ch]">We dropped a bead.</h1>
      <p className="text-body-l text-ink-soft mt-8 max-w-xl">
        This part of the page failed to load. Try again, or head back home.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button onClick={() => reset()} arrow>
          Try again
        </Button>
        <ButtonLink href="/" variant="outline">
          Back home
        </ButtonLink>
      </div>
    </section>
  );
}
