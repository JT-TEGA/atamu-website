import {
  Body,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Preview,
  Section,
  Text,
} from "@react-email/components";

export const brand = {
  cream: "#FFF4EA",
  creamDeep: "#F6E7D8",
  ink: "#1F1D1C",
  inkSoft: "#4A4542",
  teal: "#0B3638",
  coral: "#C8322A",
};

const serif = "Georgia, 'Times New Roman', serif";
const sans = "'Helvetica Neue', Arial, sans-serif";

export const styles = {
  h1: {
    fontFamily: serif,
    fontSize: "30px",
    lineHeight: "36px",
    color: brand.ink,
    margin: "0 0 16px",
    fontWeight: 400,
  },
  p: {
    fontFamily: sans,
    fontSize: "16px",
    lineHeight: "26px",
    color: brand.inkSoft,
    margin: "0 0 16px",
  },
  kicker: {
    fontFamily: sans,
    fontSize: "12px",
    letterSpacing: "2px",
    textTransform: "uppercase" as const,
    color: brand.coral,
    margin: "0 0 12px",
    fontWeight: 700,
  },
  button: {
    backgroundColor: brand.coral,
    color: "#ffffff",
    fontFamily: sans,
    fontSize: "16px",
    fontWeight: 700,
    padding: "14px 26px",
    borderRadius: "999px",
    textDecoration: "none",
    display: "inline-block",
  },
  cellLabel: {
    fontFamily: sans,
    fontSize: "13px",
    color: brand.inkSoft,
    padding: "10px 12px 10px 0",
    verticalAlign: "top" as const,
    width: "38%",
    borderBottom: `1px solid ${brand.creamDeep}`,
  },
  cellValue: {
    fontFamily: sans,
    fontSize: "15px",
    color: brand.ink,
    padding: "10px 0",
    verticalAlign: "top" as const,
    borderBottom: `1px solid ${brand.creamDeep}`,
    whiteSpace: "pre-wrap" as const,
  },
};

export function siteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://atamuclub.org").replace(/\/$/, "");
}

export function EmailLayout({ preview, children }: { preview: string; children: React.ReactNode }) {
  return (
    <Html lang="en">
      <Head />
      <Preview>{preview}</Preview>
      <Body style={{ backgroundColor: brand.cream, margin: 0, padding: "24px 0" }}>
        <Container
          style={{
            maxWidth: "560px",
            margin: "0 auto",
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            overflow: "hidden",
          }}
        >
          <Section style={{ backgroundColor: brand.teal, padding: "20px 28px" }}>
            <Img
              src={`${siteUrl()}/brand/atamu-logo.png`}
              width="48"
              height="40"
              alt="Atamu Social Club of Nigeria"
            />
          </Section>
          <Section style={{ padding: "32px 28px 8px" }}>{children}</Section>
          <Hr style={{ borderColor: brand.creamDeep, margin: "8px 28px" }} />
          <Section style={{ padding: "8px 28px 28px" }}>
            <Text style={{ ...styles.p, fontSize: "12px", lineHeight: "18px", margin: 0 }}>
              Atamu Social Club of Nigeria · Unity &amp; Progress · Founded in Lagos, 1991.
              Registered non-profit.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

/** Two-column table of submitted fields. Values are escaped by React. */
export function FieldTable({ rows }: { rows: [string, string][] }) {
  return (
    <table
      width="100%"
      cellPadding={0}
      cellSpacing={0}
      role="presentation"
      style={{ borderCollapse: "collapse", margin: "8px 0 24px" }}
    >
      <tbody>
        {rows.map(([k, v]) => (
          <tr key={k}>
            <td style={styles.cellLabel}>{k}</td>
            <td style={styles.cellValue}>{v || "—"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
