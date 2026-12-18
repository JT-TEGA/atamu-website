import type { Metadata } from "next";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/nav";
import { PageHeader } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach the Atamu Social Club of Nigeria by WhatsApp, phone or email. Ask about membership, our programmes in Urhoboland or partnering with the club.",
};

export default function ContactPage() {
  const channels = [
    {
      label: "WhatsApp",
      value: site.contact.phoneDisplay,
      href: whatsappLink(site.contact.whatsapp, "Hello Atamu, I found you on your website."),
      external: true,
      note: "Fastest way to reach us",
    },
    { label: "Phone", value: site.contact.phoneDisplay, href: `tel:${site.contact.phoneHref}` },
    { label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}` },
  ];

  return (
    <>
      <PageHeader
        kicker="Contact"
        title={
          <>
            Talk <em className="text-teal-700">to us.</em>
          </>
        }
        intro="Questions about membership, a programme or a partnership? Send us a message and an officer will get back to you."
      />

      <section className="container-site pb-24">
        <Reveal as="ul" className="grid gap-6 md:grid-cols-3">
          {channels.map((c) => (
            <li data-reveal key={c.label}>
              <a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group border-line hover:border-coral-600 flex h-full flex-col justify-between gap-10 rounded-lg border p-8 transition-colors"
              >
                <span className="kicker text-coral-600">{c.label}</span>
                <span>
                  <span className="font-display text-h3 block break-words">{c.value}</span>
                  {c.note && <span className="text-ink-soft mt-2 block text-sm">{c.note}</span>}
                </span>
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
            </li>
          ))}
        </Reveal>

        <div className="bg-cream-deep mt-6 grid gap-6 rounded-lg p-8 md:grid-cols-2">
          <div>
            <p className="kicker text-coral-700">Where we meet</p>
            <p className="font-display text-h3 mt-2">{site.contact.address ?? "Lagos, Nigeria"}</p>
            <p className="text-ink-soft mt-2">
              Meeting details are shared with members and applicants on request.
            </p>
          </div>
          <div>
            <p className="kicker text-coral-700">Follow us</p>
            <ul className="mt-3 flex gap-4">
              <li>
                <a
                  href={site.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-h3 hover:text-coral-600"
                >
                  YouTube
                </a>
              </li>
              <li>
                <a
                  href={site.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-h3 hover:text-coral-600"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="on-dark grain text-cream bg-teal-950">
        <div className="container-site relative z-[2] grid gap-10 py-20 md:grid-cols-2 md:py-28">
          <div>
            <h2 className="text-h2">Want to join?</h2>
            <p className="text-cream/80 mt-4 max-w-md">
              Tell us about yourself. It takes two minutes.
            </p>
            <ButtonLink href="/join" className="mt-8" arrow>
              Join Atamu
            </ButtonLink>
          </div>
          <div>
            <h2 className="text-h2">Want to partner?</h2>
            <p className="text-cream/80 mt-4 max-w-md">
              Back a retreat, the Education Fund or our medical outreach.
            </p>
            <ButtonLink href="/partner" variant="outline-light" className="mt-8" arrow>
              Partner with us
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
