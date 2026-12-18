"use client";

import { useEffect, useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";

export function SuccessPanel({
  title,
  body,
  whatsappUrl,
  location,
}: {
  title: React.ReactNode;
  body: string;
  whatsappUrl: string;
  location: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div role="status" data-track-location={location} className="py-6 text-center md:py-10">
      <span
        aria-hidden="true"
        className="bg-coral-600 mx-auto block size-5 rounded-full shadow-[0_0_0_8px_rgb(200_50_42/0.15)]"
      />
      <h2 ref={ref} tabIndex={-1} className="font-display text-h2 mt-8 outline-none">
        {title}
      </h2>
      <p className="text-body-l text-ink-soft mx-auto mt-5 max-w-md">{body}</p>
      <div className="mt-10 flex flex-col items-center gap-4">
        <ButtonLink href={whatsappUrl} external variant="ink" arrow>
          Chat with us on WhatsApp
        </ButtonLink>
        <ButtonLink href="/our-story" variant="outline">
          Read our story while you wait
        </ButtonLink>
      </div>
    </div>
  );
}
