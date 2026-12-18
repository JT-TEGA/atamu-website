import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { NoScriptNote } from "@/components/forms/fields";
import { whatsappLink } from "@/lib/nav";
import { site } from "@/content/site";
import { PartnerForm } from "@/components/forms/PartnerForm";
import { FormToken } from "@/components/forms/FormToken";
import { partnerInterest } from "@/content/schema";

export const metadata: Metadata = {
  title: "Partner with Us",
  description:
    "Sponsor the Atamu annual retreat, the Education Endowment Fund or free medical outreach in Urhoboland. Send an enquiry and an officer will reply.",
};

const areas = [
  {
    title: "Annual Retreat",
    body: "A weekend that brings members, families and guests together in Urhoboland. Sponsors are recognised on the day.",
  },
  {
    title: "Education Endowment Fund",
    body: "The ₦100m fund behind scholarships and school support for Urhobo students.",
  },
  {
    title: "Medical Outreach",
    body: "Free check-ups, drugs and referrals for rural communities, run with volunteer doctors.",
  },
];

/** Reads ?interest= (PRD AC12.4) and renders the form with its signed token. */
async function PartnerFormWithParams({
  searchParams,
}: {
  searchParams: Promise<{ [k: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  const parsed = partnerInterest.safeParse(sp.interest);
  return (
    <PartnerForm initialInterest={parsed.success ? parsed.data : undefined} token={<FormToken />} />
  );
}

function FormSkeleton() {
  return (
    <div aria-hidden="true" className="grid animate-pulse gap-6 motion-reduce:animate-none">
      {Array.from({ length: 5 }, (_, i) => (
        <div key={i} className="bg-cream-deep h-14 rounded-full" />
      ))}
      <div className="bg-cream-deep h-40 rounded-3xl" />
      <div className="bg-coral-600/30 h-14 rounded-full" />
    </div>
  );
}

export default function PartnerPage(props: PageProps<"/partner">) {
  return (
    <>
      <PageHeader
        kicker="Partner with us"
        title={
          <>
            Back the work <em className="text-teal-700">in Urhoboland.</em>
          </>
        }
        intro="Companies, alumni and friends of the Urhobo nation help us run our programmes. Tell us what you'd like to support and an officer will reply."
      />

      <section className="container-site grid gap-12 pb-24 md:pb-32 lg:grid-cols-12 lg:gap-16">
        <Reveal as="aside" className="order-2 lg:order-1 lg:col-span-5">
          <h2 data-reveal className="kicker text-coral-600">
            Where your support goes
          </h2>
          <ul className="mt-6 grid gap-6">
            {areas.map((a) => (
              <li data-reveal key={a.title} className="border-line border-t pt-5">
                <h3 className="font-display text-h3">{a.title}</h3>
                <p className="text-ink-soft mt-2">{a.body}</p>
              </li>
            ))}
          </ul>
          <p data-reveal className="text-ink-soft mt-10 text-sm">
            We don&apos;t take payments on this website. An officer will share the club&apos;s
            official account details with you directly.
          </p>
        </Reveal>

        <div className="order-1 lg:order-2 lg:col-span-7">
          <div className="shadow-card rounded-[2rem] bg-white p-6 sm:p-10">
            <h2 className="font-display text-h3">Send an enquiry</h2>
            <div className="mt-6 grid gap-6">
              <NoScriptNote
                whatsappUrl={whatsappLink(
                  site.contact.whatsapp,
                  "Hello Atamu, I'd like to support your work.",
                )}
              />
              <Suspense fallback={<FormSkeleton />}>
                <PartnerFormWithParams searchParams={props.searchParams} />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
