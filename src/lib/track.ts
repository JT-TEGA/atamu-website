"use client";

/**
 * Analytics events (PRD F18). Wired to Vercel Web Analytics in M5; until then
 * this is a safe no-op so components can call it already.
 */
type Props = Record<string, string | number | boolean | null>;

export function track(name: string, props?: Props) {
  const w = window as Window & { __atamuTrack?: (n: string, p?: Props) => void };
  w.__atamuTrack?.(name, props);
}
