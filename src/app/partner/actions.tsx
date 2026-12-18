"use server";

import { partnerInterestLabels, partnerSchema, type FormResult } from "@/lib/forms/schemas";
import type { PartnerInterest } from "@/content/schema";
import { handleForm, recipient } from "@/lib/forms/handle";
import { oneLine } from "@/lib/forms/guard";
import { PartnerNotification } from "@/emails/PartnerNotification";
import { AutoReply } from "@/emails/AutoReply";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/nav";

export async function submitPartner(_prev: FormResult, formData: FormData): Promise<FormResult> {
  return handleForm({
    form: "partner",
    formData,
    schema: partnerSchema,
    firstName: (d) => d.fullName.split(/\s+/)[0] ?? d.fullName,
    notify: (d) => ({
      to: recipient("PARTNER_TO_EMAIL"),
      subject: oneLine(
        `New partnership enquiry: ${partnerInterestLabels[d.interest as PartnerInterest]} (${d.organisation || d.fullName})`,
        140,
      ),
      replyTo: d.email,
      react: <PartnerNotification d={d} />,
    }),
    autoReply: (d) => ({
      to: d.email,
      subject: "Migwo! Thank you for wanting to support Atamu",
      react: (
        <AutoReply
          kind="partner"
          firstName={d.fullName.split(/\s+/)[0] ?? d.fullName}
          whatsappUrl={whatsappLink(
            site.contact.whatsapp,
            `Hello Atamu, I just sent a partnership enquiry on the website. My name is ${d.fullName}.`,
          )}
        />
      ),
    }),
  });
}
