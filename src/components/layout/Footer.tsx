import Link from "next/link";
import { Suspense } from "react";
import { navLinks, whatsappLink } from "@/lib/nav";
import { site } from "@/content/site";
import { Logo } from "./Logo";
import { PatternBand } from "@/components/ui/PatternBand";
import { CurrentYear } from "./CurrentYear";

export function Footer() {
  return (
    <footer data-track-location="footer" className="on-dark grain text-cream bg-teal-950">
      <PatternBand tone="dark" />
      <div className="container-site relative z-[2] grid gap-12 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-5">
          <Logo light />
          <p className="text-cream/80 mt-6 max-w-sm">{site.mission}</p>
          <p lang="urh" className="kicker text-coral-200 mt-6">
            Atamuoooo! Erhuvwu
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <p className="kicker text-cream/60 mb-4">Explore</p>
          <ul className="space-y-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-coral-200 transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/join" className="hover:text-coral-200 transition-colors">
                Join Atamu
              </Link>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="kicker text-cream/60 mb-4">Reach us</p>
          <ul className="space-y-2">
            <li>
              <a
                href={whatsappLink(site.contact.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-coral-200 transition-colors"
              >
                WhatsApp {site.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.contact.email}`}
                className="hover:text-coral-200 transition-colors"
              >
                {site.contact.email}
              </a>
            </li>
            <li className="text-cream/70">{site.contact.address ?? "Lagos, Nigeria"}</li>
          </ul>
          <ul className="mt-6 flex gap-4">
            <li>
              <a
                href={site.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="kicker hover:text-coral-200 transition-colors"
              >
                YouTube
              </a>
            </li>
            <li>
              <a
                href={site.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="kicker hover:text-coral-200 transition-colors"
              >
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-line-light relative z-[2] border-t">
        <div className="container-site text-cream/60 flex flex-col gap-2 py-6 text-sm md:flex-row md:justify-between">
          <p>
            © {site.foundedYear}–
            <Suspense fallback={<span>{site.foundedYear}</span>}>
              <CurrentYear />
            </Suspense>{" "}
            {site.name}. Registered non-profit.
          </p>
          <Link href="/privacy" className="hover:text-cream transition-colors">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
