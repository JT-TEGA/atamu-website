"use client";

import { track as vercelTrack } from "@vercel/analytics";

/**
 * Analytics events (PRD F18): join_submitted, partner_submitted,
 * whatsapp_clicked {location}, calendar_added {type}, video_played.
 * Vercel only records these on production deployments.
 */
type Props = Record<string, string | number | boolean | null>;

export function track(name: string, props?: Props) {
  try {
    vercelTrack(name, props);
  } catch {
    // Analytics must never break the page.
  }
}
