import "server-only";
import { Resend } from "resend";
import { render } from "@react-email/render";

/**
 * Sends one email through Resend. Templates are React Email components, so every
 * value is escaped by React when rendered (PRD AC20.3).
 *
 * Without RESEND_API_KEY in development, the email is printed to the terminal
 * instead, so the forms can be tested locally before Resend is set up.
 */
export type SendResult = { ok: true; id?: string } | { ok: false; error: string };

export async function sendEmail(opts: {
  to: string;
  subject: string;
  react: React.ReactElement;
  replyTo?: string;
}): Promise<SendResult> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || "Atamu Social Club <onboarding@resend.dev>";
  const [html, text] = await Promise.all([
    render(opts.react),
    render(opts.react, { plainText: true }),
  ]);

  if (!key) {
    if (process.env.NODE_ENV !== "production") {
      console.info(
        `\n[atamu:mail] RESEND_API_KEY not set, so this email was not sent.\n  to: ${opts.to}\n  subject: ${opts.subject}\n  reply-to: ${opts.replyTo ?? "-"}\n${text}\n`,
      );
      return { ok: true, id: "dev-console" };
    }
    return { ok: false, error: "RESEND_API_KEY is not set" };
  }

  try {
    const resend = new Resend(key);
    const { data, error } = await resend.emails.send({
      from,
      to: opts.to,
      subject: opts.subject,
      html,
      text,
      replyTo: opts.replyTo,
    });
    if (error) return { ok: false, error: `${error.name}: ${error.message}` };
    return { ok: true, id: data?.id };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}
