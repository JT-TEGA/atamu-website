import "server-only";
import type { z } from "zod";
import { checkToken } from "./guard";
import { HONEYPOT, TOKEN, type FormResult } from "./schemas";
import { sendEmail } from "./mail";

/**
 * Shared server-action pipeline (PRD section 11):
 * spam guards → Zod validation → notification email → auto-reply (non-fatal).
 * Nothing is stored.
 */
export async function handleForm<S extends z.ZodType>(opts: {
  form: string;
  formData: FormData;
  schema: S;
  firstName: (d: z.output<S>) => string;
  notify: (d: z.output<S>) => Parameters<typeof sendEmail>[0];
  autoReply: (d: z.output<S>) => Parameters<typeof sendEmail>[0];
}): Promise<FormResult> {
  const { formData, schema, form } = opts;

  const raw: Record<string, string> = {};
  for (const [k, v] of formData.entries()) {
    if (typeof v === "string" && !k.startsWith("$ACTION")) raw[k] = v;
  }
  const values = { ...raw };
  delete values[HONEYPOT];
  delete values[TOKEN];

  // F20: bots get a fake success and no email.
  const honeypot = (raw[HONEYPOT] ?? "").trim();
  const token = checkToken(raw[TOKEN], Date.now());
  if (token === "no-secret") {
    console.error(`[atamu:${form}] FORM_SIGNING_SECRET is missing or shorter than 32 characters.`);
    return {
      status: "error",
      formError: "We couldn't send that. Please try again, or message us on WhatsApp.",
      values,
    };
  }
  if (honeypot || token !== "ok") {
    console.warn(`[atamu:${form}] spam blocked (${honeypot ? "honeypot" : token})`);
    return { status: "ok", firstName: "" };
  }

  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return { status: "error", fieldErrors, values };
  }
  const data = parsed.data as z.output<S>;

  const notified = await sendEmail(opts.notify(data));
  if (!notified.ok) {
    console.error(`[atamu:${form}] notification failed: ${notified.error}`);
    return {
      status: "error",
      formError: "We couldn't send that. Please try again, or message us on WhatsApp.",
      values,
    };
  }

  // AC11.10: the visitor still sees success if only the auto-reply fails.
  const replied = await sendEmail(opts.autoReply(data));
  if (!replied.ok) console.error(`[atamu:${form}] auto-reply failed: ${replied.error}`);

  return { status: "ok", firstName: opts.firstName(data) };
}

export function recipient(envName: "JOIN_TO_EMAIL" | "PARTNER_TO_EMAIL") {
  return process.env[envName] || process.env.JOIN_TO_EMAIL || "delivered@resend.dev";
}
