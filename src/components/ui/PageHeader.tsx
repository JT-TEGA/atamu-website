import { Reveal } from "./Reveal";

/** Editorial page opener used by every inner page. */
export function PageHeader({
  kicker,
  title,
  intro,
  children,
}: {
  kicker: string;
  title: React.ReactNode;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="container-site pt-16 pb-12 md:pt-28 md:pb-20">
      <Reveal>
        <p data-reveal className="kicker text-coral-600">
          {kicker}
        </p>
        <h1 data-reveal className="text-h1 mt-6 max-w-[16ch]">
          {title}
        </h1>
        {intro && (
          <p data-reveal className="text-body-l text-ink-soft mt-8 max-w-2xl">
            {intro}
          </p>
        )}
        {children && (
          <div data-reveal className="mt-10">
            {children}
          </div>
        )}
      </Reveal>
    </header>
  );
}
