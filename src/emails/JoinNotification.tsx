import { Heading, Text } from "@react-email/components";
import type { JoinData } from "@/lib/forms/schemas";
import { EmailLayout, FieldTable, styles } from "./Layout";

export function JoinNotification({ d }: { d: JoinData }) {
  return (
    <EmailLayout preview={`${d.firstName} ${d.lastName} from ${d.location} wants to join Atamu.`}>
      <Text style={styles.kicker}>New membership interest</Text>
      <Heading as="h1" style={styles.h1}>
        {d.firstName} {d.lastName} wants to join.
      </Heading>
      <Text style={styles.p}>
        Reply to this email to answer them directly, or reach them on WhatsApp.
      </Text>
      <FieldTable
        rows={[
          ["First name", d.firstName],
          ["Last name", d.lastName],
          ["Email", d.email],
          ["WhatsApp", d.whatsapp],
          ["Hometown / LGA", d.hometown],
          ["Profession", d.profession],
          ["City and country", d.location],
          ["Heard about us", d.heardFrom ?? ""],
          ["Referring member", d.referrer],
          ["Consent to contact", "Yes"],
        ]}
      />
    </EmailLayout>
  );
}
