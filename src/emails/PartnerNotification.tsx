import { Heading, Text } from "@react-email/components";
import { partnerInterestLabels, type PartnerData } from "@/lib/forms/schemas";
import type { PartnerInterest } from "@/content/schema";
import { EmailLayout, FieldTable, styles } from "./Layout";

export function PartnerNotification({ d }: { d: PartnerData }) {
  const interest = partnerInterestLabels[d.interest as PartnerInterest];
  return (
    <EmailLayout preview={`${d.fullName} is interested in supporting ${interest}.`}>
      <Text style={styles.kicker}>New partnership enquiry</Text>
      <Heading as="h1" style={styles.h1}>
        {d.organisation || d.fullName} wants to support {interest}.
      </Heading>
      <Text style={styles.p}>Reply to this email to answer them directly.</Text>
      <FieldTable
        rows={[
          ["Full name", d.fullName],
          ["Organisation", d.organisation],
          ["Email", d.email],
          ["Phone", d.phone],
          ["Interest", interest],
          ["Message", d.message],
          ["Consent to contact", "Yes"],
        ]}
      />
    </EmailLayout>
  );
}
