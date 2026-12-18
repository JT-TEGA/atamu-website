const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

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
      <p style={d(0)} className="anim-rise kicker text-coral-600">
        {kicker}
      </p>
      <h1 style={d(80)} className="anim-rise text-h1 mt-6 max-w-[16ch]">
        {title}
      </h1>
      {intro && (
        <p style={d(160)} className="anim-rise text-body-l text-ink-soft mt-8 max-w-2xl">
          {intro}
        </p>
      )}
      {children && (
        <div style={d(240)} className="anim-rise mt-10">
          {children}
        </div>
      )}
    </header>
  );
}
