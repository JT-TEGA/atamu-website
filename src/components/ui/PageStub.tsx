import { ButtonLink } from "@/components/ui/Button";

/** Temporary page shell until the page is built in its milestone (PRD §14). */
export function PageStub({
  kicker,
  title,
  milestone,
}: {
  kicker: string;
  title: string;
  milestone: string;
}) {
  return (
    <section className="container-site py-24 md:py-36">
      <p className="kicker text-coral-600">{kicker}</p>
      <h1 className="text-h1 mt-6 max-w-[14ch]">{title}</h1>
      <p className="text-body-l text-ink-soft mt-8 max-w-xl">
        This page is being built ({milestone}). In the meantime, you can still reach us.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/join" arrow>
          Join Atamu
        </ButtonLink>
        <ButtonLink href="/" variant="outline">
          Back home
        </ButtonLink>
      </div>
    </section>
  );
}
