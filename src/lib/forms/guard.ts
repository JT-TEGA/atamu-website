import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Spam guards (PRD F20). A form carries a timestamp signed with HMAC when the
 * page is served. Submissions faster than MIN_MS, or with a forged or missing
 * token, are treated as bots: the server pretends it worked and sends nothing.
 */
const MIN_MS = 3_000;
const MAX_MS = 7 * 24 * 60 * 60 * 1000;
const DEV_SECRET = "dev-only-secret-do-not-use-in-production";

export function signingSecret(): string | null {
  const s = process.env.FORM_SIGNING_SECRET;
  if (s && s.length >= 32) return s;
  if (process.env.NODE_ENV !== "production") return DEV_SECRET;
  return null;
}

const mac = (secret: string, ts: string) =>
  createHmac("sha256", secret).update(`atamu-form:${ts}`).digest("base64url");

export function signToken(now: number = Date.now()): string {
  const secret = signingSecret();
  if (!secret) return "";
  const ts = String(now);
  return `${ts}.${mac(secret, ts)}`;
}

export type TokenCheck = "ok" | "too-fast" | "invalid" | "no-secret";

export function checkToken(token: unknown, now: number): TokenCheck {
  const secret = signingSecret();
  if (!secret) return "no-secret";
  if (typeof token !== "string" || !token.includes(".")) return "invalid";
  const [ts, sig] = token.split(".", 2);
  const expected = Buffer.from(mac(secret, ts));
  const given = Buffer.from(sig ?? "");
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return "invalid";
  const age = now - Number(ts);
  if (!Number.isFinite(age) || age > MAX_MS || age < 0) return "invalid";
  if (age < MIN_MS) return "too-fast";
  return "ok";
}

/** One line for subjects and headers: no newlines (header injection), capped length. */
export const oneLine = (v: string, max = 80) =>
  v
    .replace(/[\r\n\t]+/g, " ")
    .slice(0, max)
    .trim();
