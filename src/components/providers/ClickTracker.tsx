"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { track } from "@/lib/track";

/**
 * One delegated listener for every WhatsApp link on the site (PRD AC18.2), so
 * server components don't need client wrappers. The location comes from the
 * nearest `data-track-location`, or the current path.
 */
export function ClickTracker() {
  const pathname = usePathname();
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="https://wa.me/"]');
      if (!a) return;
      const loc = a.closest<HTMLElement>("[data-track-location]")?.dataset.trackLocation;
      track("whatsapp_clicked", { location: loc ?? pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [pathname]);
  return null;
}
