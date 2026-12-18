import Link from "next/link";
import clsx from "clsx";

type Variant = "coral" | "ink" | "outline" | "outline-light" | "cream";

const variants: Record<Variant, string> = {
  coral: "bg-coral-600 text-white hover:bg-coral-700",
  ink: "bg-ink text-cream hover:bg-teal-950",
  cream: "bg-cream text-ink hover:bg-white",
  outline: "border border-ink/80 text-ink hover:bg-ink hover:text-cream",
  "outline-light": "border border-cream/70 text-cream hover:bg-cream hover:text-ink",
};

const base =
  "group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 py-3 text-[0.95rem] font-semibold transition-colors duration-300";

type Common = { variant?: Variant; className?: string; children: React.ReactNode; arrow?: boolean };

function Arrow() {
  return (
    <span
      aria-hidden="true"
      className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1 group-focus-visible:translate-x-1"
    >
      →
    </span>
  );
}

export function ButtonLink({
  href,
  variant = "coral",
  className,
  children,
  arrow,
  external,
  ...rest
}: Common & { href: string; external?: boolean } & Omit<
    React.AnchorHTMLAttributes<HTMLAnchorElement>,
    "href"
  >) {
  const cls = clsx(base, variants[variant], className);
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
        {arrow && <Arrow />}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

export function Button({
  variant = "coral",
  className,
  children,
  arrow,
  ...rest
}: Common & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={clsx(base, variants[variant], "disabled:opacity-60", className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}

/** Editorial underlined text link: "READ THE STORY ⟶" (ref 01). */
export function StoryLink({
  href,
  children,
  className,
  light,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  light?: boolean;
}) {
  return (
    <Link
      href={href}
      className={clsx(
        "kicker group relative inline-flex items-center gap-2 pb-1",
        light ? "text-cream" : "text-ink",
        className,
      )}
    >
      {children}
      <span
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-1"
      >
        →
      </span>
      <span
        aria-hidden="true"
        className={clsx(
          "absolute bottom-0 left-0 h-px w-full origin-left scale-x-100 transition-transform duration-500 ease-out group-hover:scale-x-0 group-focus-visible:scale-x-0",
          light ? "bg-cream" : "bg-ink",
        )}
      />
      <span
        aria-hidden="true"
        className="bg-coral-600 absolute bottom-0 left-0 h-px w-full origin-right scale-x-0 transition-transform delay-150 duration-500 ease-out group-hover:origin-left group-hover:scale-x-100 group-focus-visible:origin-left group-focus-visible:scale-x-100"
      />
    </Link>
  );
}
