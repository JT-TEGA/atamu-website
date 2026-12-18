"use server";

import { joinSchema, type FormResult } from "@/lib/forms/schemas";
import { handleForm, recipient } from "@/lib/forms/handle";
import { oneLine } from "@/lib/forms/guard";
import { JoinNotification } from "@/emails/JoinNotification";
import { AutoReply } from "@/emails/AutoReply";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/nav";

export async function submitJoin(_prev: FormResult, formData: FormData): Promise<FormResult> {
  return handleForm({
    form: "join",
    formData,
    schema: joinSchema,
    firstName: (d) => d.firstName,
    notify: (d) => ({
      to: recipient("JOIN_TO_EMAIL"),
      subject: oneLine(
        `New Atamu membership interest: ${d.firstName} ${d.lastName} (${d.location})`,
        140,
      ),
      replyTo: d.email,
      react: <JoinNotification d={d} />,
    }),
    autoReply: (d) => ({
      to: d.email,
      subject: "Migwo! We've received your interest in Atamu",
      react: (
        <AutoReply
          kind="join"
          firstName={d.firstName}
          whatsappUrl={whatsappLink(
            site.contact.whatsapp,
            `Hello Atamu, I just applied on the website. My name is ${d.firstName} ${d.lastName}.`,
          )}
        />
      ),
    }),
  });
}
