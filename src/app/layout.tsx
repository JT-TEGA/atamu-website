import { siteUrl } from "@/lib/url";
import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { ClickTracker } from "@/components/providers/ClickTracker";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/content/site";

const display = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  // Variable font: one file covers every weight.
  display: "swap",
});

const label = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} · ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description:
    "An Urhobo socio-cultural club founded in Lagos in 1991. We gather, we teach, we heal and we fund education across Urhoboland. Join us.",
  applicationName: site.name,
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: site.name, locale: "en_NG" },
  twitter: { card: "summary_large_image" },
  robots:
    process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production"
      ? { index: false }
      : undefined,
};

export const viewport: Viewport = {
  themeColor: "#0b3638",
};

// Runs before paint: enables hide-before-reveal only when JS runs and motion is allowed.
// Safety net: if animation code hasn't taken over within 3s, show everything.
const motionFlag = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('js-motion');setTimeout(function(){d.classList.remove('js-motion')},3000)}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${label.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="bg-ink text-cream sr-only z-[100] rounded-full px-5 py-3 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <Header whatsapp={site.contact.whatsapp} />
          <main id="main" tabIndex={-1} className="flex-1 pt-20 outline-none md:pt-24">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
        <ClickTracker />
        {process.env.VERCEL_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
