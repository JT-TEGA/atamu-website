import type { Metadata } from "next";
import { site } from "@/content/site";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How the Atamu Social Club of Nigeria handles the details you send through the Join and Partner forms on this website, who sees them and your rights.",
};

const sections = [
  {
    h: "What we collect",
    p: "Only what you type into our Join or Partner forms: your name, contact details, and the information those forms ask for. We do not use tracking cookies. We count visits with Vercel Web Analytics, which does not identify you.",
  },
  {
    h: "Why we collect it",
    p: "To reply to you about membership or a partnership. Nothing else. We never sell or share your details.",
  },
  {
    h: "Who sees it",
    p: "Your form is emailed to club officers (the General Secretary and the site administrator). It is not stored in a database on this website. Our email provider, Resend, processes the message to deliver it.",
  },
  {
    h: "How long we keep it",
    p: "For as long as we need it to deal with your request, or while you are a member.",
  },
  {
    h: "Your rights",
    p: `Under Nigeria's Data Protection Act 2023, you can ask to see, correct or delete the details you sent us. Email ${site.contact.email} and we will respond within 30 days.`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader kicker="Privacy" title="How we handle your details." intro="Short and plain." />
      <div className="container-site max-w-3xl space-y-12 pb-24">
        {sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-h3">{s.h}</h2>
            <p className="text-ink-soft mt-3">{s.p}</p>
          </section>
        ))}
        <p className="text-ink-soft text-sm">Last updated: December 2026.</p>
      </div>
    </>
  );
}
