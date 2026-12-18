import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

export function Logo({ light, className }: { light?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Atamu Social Club of Nigeria, home"
      className={clsx("flex items-center gap-3", className)}
    >
      <Image
        src="/brand/atamu-logo.png"
        alt=""
        width={640}
        height={538}
        priority
        className="h-10 w-auto md:h-11"
        sizes="56px"
      />
      <span className={clsx("leading-none whitespace-nowrap", light ? "text-cream" : "text-ink")}>
        <span className="font-label block text-[1.15rem] font-bold tracking-[0.12em] uppercase">
          Atamu
        </span>
        <span className="font-label block text-[0.68rem] font-medium tracking-[0.2em] uppercase opacity-70">
          Social Club of Nigeria
        </span>
      </span>
    </Link>
  );
}
