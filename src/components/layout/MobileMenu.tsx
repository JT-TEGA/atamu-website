"use client";

import { createPortal } from "react-dom";

import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import clsx from "clsx";
import { navLinks, whatsappLink } from "@/lib/nav";
import { ButtonLink } from "@/components/ui/Button";

const noop = () => () => {};

/** Full-screen mobile menu (PRD AC1.2): focus moves in, Esc closes, focus returns. */
export function MobileMenu({
  open,
  onClose,
  whatsapp,
}: {
  open: boolean;
  onClose: () => void;
  whatsapp: string;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const mounted = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const focusables = panel.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  // Rendered into <body>: the condensed header uses backdrop-blur, which would
  // otherwise trap this fixed overlay inside the header's 64px box.
  if (!mounted) return null;
  return createPortal(
    <div
      id="mobile-menu"
      ref={panel}
      role="dialog"
      data-track-location="mobile-menu"
      aria-modal="true"
      aria-label="Menu"
      hidden={!open}
      data-lenis-prevent
      className={clsx(
        "on-dark grain text-cream fixed inset-0 z-[60] flex h-[100dvh] flex-col overflow-y-auto overscroll-contain bg-teal-950 lg:hidden",
      )}
    >
      <div className="container-site flex items-center justify-between py-4">
        <span className="kicker text-coral-200">Menu</span>
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="border-cream/30 flex h-12 w-12 items-center justify-center rounded-full border text-2xl"
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>

      <nav aria-label="Mobile" className="container-site relative z-[2] flex-1 py-6">
        <ul className="flex flex-col gap-1">
          <li>
            <Link href="/" className="font-display block py-2 text-[2.25rem] leading-tight">
              Home
            </Link>
          </li>
          {navLinks.map((l, i) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="font-display flex items-baseline gap-4 py-2 text-[2.25rem] leading-tight"
              >
                <span className="font-label text-coral-200 text-sm tracking-widest">0{i + 1}</span>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-site relative z-[2] flex flex-col gap-3 pb-[calc(env(safe-area-inset-bottom)+6rem)]">
        <ButtonLink href="/join" arrow>
          Join Atamu
        </ButtonLink>
        <ButtonLink
          href={whatsappLink(whatsapp, "Hello Atamu, I'd like to know more about the club.")}
          external
          variant="outline-light"
        >
          Chat on WhatsApp
        </ButtonLink>
      </div>
    </div>,
    document.body,
  );
}
