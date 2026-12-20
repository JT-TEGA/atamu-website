"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { navLinks } from "@/lib/nav";
import { Logo } from "./Logo";
import { ButtonLink } from "@/components/ui/Button";
import { MobileMenu } from "./MobileMenu";

/** `whatsapp` comes from the server so content (and Zod) stay out of the browser bundle. */
export function Header({ whatsapp }: { whatsapp: string }) {
  const pathname = usePathname();
  const [condensed, setCondensed] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on navigation (state reset during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-300",
        condensed
          ? "bg-cream/95 py-2 shadow-[0_1px_0_var(--color-line)] backdrop-blur"
          : "bg-cream py-4",
      )}
    >
      <div className="container-site flex items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-6 2xl:gap-8">
            {navLinks.map((l) => {
              const active = pathname === l.href || pathname.startsWith(`${l.href}/`);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={clsx(
                      "kicker hover:text-coral-600 relative py-2 whitespace-nowrap transition-colors",
                      active ? "text-coral-600" : "text-ink",
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:block">
            <ButtonLink href="/join" arrow>
              Join Atamu
            </ButtonLink>
          </span>
          <button
            ref={menuButton}
            type="button"
            className="border-ink/20 flex h-12 w-12 items-center justify-center rounded-full border xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
              <span className="bg-ink block h-[2px] w-full" />
              <span className="bg-ink block h-[2px] w-3/4" />
            </span>
          </button>
        </div>
      </div>

      <MobileMenu
        whatsapp={whatsapp}
        open={open}
        onClose={() => {
          setOpen(false);
          menuButton.current?.focus();
        }}
      />
    </header>
  );
}
