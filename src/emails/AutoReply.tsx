import { Button, Heading, Text } from "@react-email/components";
import { EmailLayout, styles } from "./Layout";

/**
 * Auto-reply for both forms (PRD AC11.7, AC12.2). The "what happens next" steps
 * are placeholders until the club confirms its real process (docs/PLACEHOLDERS.md).
 */
export function AutoReply({
  firstName,
  kind,
  whatsappUrl,
}: {
  firstName: string;
  kind: "join" | "partner";
  whatsappUrl: string;
}) {
  const join = kind === "join";
  const steps = join
    ? [
        "The General Secretary reads every application personally.",
        "An officer will call or WhatsApp you within about a week to say hello.",
        "You'll be invited to a meeting or event to meet members before you join formally.",
      ]
    : [
        "Your message goes straight to the club's executive committee.",
        "An officer will contact you within about a week to talk through how you'd like to help.",
        "We'll share details of the programme, its budget and how support is acknowledged.",
      ];

  return (
    <EmailLayout
      preview={
        join
          ? "We've received your interest in joining Atamu."
          : "Thank you for wanting to support Atamu's work."
      }
    >
      <Text style={styles.kicker}>{join ? "Migwo! Welcome" : "Migwo! Thank you"}</Text>
      <Heading as="h1" style={styles.h1}>
        {join ? `We've received you, ${firstName}.` : `Thank you, ${firstName}.`}
      </Heading>
      <Text style={styles.p}>
        {join
          ? "Thank you for wanting to join the Atamu Social Club of Nigeria. Since 1991 we've brought Urhobo sons and daughters together for unity and progress, and we'd love you to be part of the next chapter."
          : "Thank you for wanting to support the work of the Atamu Social Club of Nigeria in Urhoboland. Partners like you make our retreats, the Education Endowment Fund and our medical outreach possible."}
      </Text>
      <Text style={{ ...styles.p, fontWeight: 700, color: "#1F1D1C", margin: "8px 0 8px" }}>
        What happens next
      </Text>
      {steps.map((s, i) => (
        <Text key={i} style={{ ...styles.p, margin: "0 0 8px" }}>
          {i + 1}. {s}
        </Text>
      ))}
      <Text style={{ ...styles.p, marginTop: "16px" }}>
        Can&apos;t wait? Say hello on WhatsApp now.
      </Text>
      <Button href={whatsappUrl} style={styles.button}>
        Chat with us on WhatsApp
      </Button>
      <Text style={{ ...styles.p, marginTop: "24px" }}>
        Unity &amp; Progress,
        <br />
        Atamu Social Club of Nigeria
      </Text>
    </EmailLayout>
  );
}
