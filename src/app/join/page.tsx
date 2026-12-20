import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { NoScriptNote } from "@/components/forms/fields";
import { whatsappLink } from "@/lib/nav";
import { site } from "@/content/site";
import { JoinForm } from "@/components/forms/JoinForm";
import { FormToken } from "@/components/forms/FormToken";
import { Bead } from "@/components/home/TravellingBead";

export const metadata: Metadata = {
  title: "Join Atamu",
  description:
    "Join the Atamu Social Club of Nigeria. Tell us a little about yourself and the General Secretary will be in touch about membership.",
};

/* Placeholder copy: the club hasn't confirmed its membership process yet (docs/PLACEHOLDERS.md). */
const meaning = [
  "A network of Urhobo professionals in Lagos and around the world.",
  "A seat at the annual retreat, Atamu Day and the club's meetings.",
  "A hand in real work: education support, medical support, human capital development and cultural book publications.",
];

const steps = [
  {
    n: "01",
    title: "Tell us about you",
    body: "Fill in the short form. It takes about two minutes.",
  },
  {
    n: "02",
    title: "We get in touch",
    body: "The General Secretary reads every form and an officer calls or WhatsApps you.",
  },
  {
    n: "03",
    title: "Meet the family",
    body: "You're invited to a meeting or event to meet members before joining formally.",
  },
];

export default function JoinPage() {
  return (
    <>
      <PageHeader
        kicker="Join Atamu"
        title={
          <>
            Write the next chapter <em className="text-teal-700">with us.</em>
          </>
        }
        intro="Since 1991, Urhobo sons and daughters have met in Lagos for unity and progress. If you share that pride, we'd love to hear from you."
      />

      <section className="container-site grid gap-12 pb-24 md:pb-32 lg:grid-cols-12 lg:gap-16">
        <Reveal as="aside" className="order-2 lg:order-1 lg:col-span-5">
          <h2 data-reveal className="kicker text-coral-600">
            Who can join
          </h2>
          <ul data-reveal className="mt-6 grid gap-4">
            {site.eligibility.map((m) => (
              <li key={m} className="flex gap-4">
                <span aria-hidden="true" className="mt-1 font-semibold text-teal-700">
                  ✓
                </span>
                <span className="text-body-l">{m}</span>
              </li>
            ))}
          </ul>

          <h2 data-reveal className="kicker text-coral-600 mt-14">
            What membership means
          </h2>
          <ul data-reveal className="mt-6 grid gap-4">
            {meaning.map((m) => (
              <li key={m} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="bg-coral-600 mt-2.5 size-2 shrink-0 rounded-full"
                />
                <span className="text-body-l">{m}</span>
              </li>
            ))}
          </ul>

          <h2 data-reveal className="kicker text-coral-600 mt-14">
            What happens next
          </h2>
          <ol data-reveal className="mt-6 grid gap-6">
            {steps.map((s) => (
              <li key={s.n} className="border-line grid grid-cols-[3.5rem_1fr] gap-4 border-t pt-5">
                <span className="font-display text-h3 text-teal-700">{s.n}</span>
                <span>
                  <span className="block font-semibold">{s.title}</span>
                  <span className="text-ink-soft mt-1 block">{s.body}</span>
                </span>
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="relative order-1 lg:order-2 lg:col-span-7">
          <Bead className="absolute -top-3 right-8 z-[2]" />
          <div className="shadow-card rounded-[2rem] bg-white p-6 sm:p-10">
            <h2 className="font-display text-h3">Your details</h2>
            <div className="mt-6 grid gap-6">
              <NoScriptNote
                whatsappUrl={whatsappLink(
                  site.contact.whatsapp,
                  "Hello Atamu, I'd like to join the club.",
                )}
              />
              <JoinForm
                token={
                  <Suspense fallback={null}>
                    <FormToken />
                  </Suspense>
                }
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
