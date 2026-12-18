import clsx from "clsx";
import { useId } from "react";

/**
 * Original Atamu pattern band (PRD F16). Motif: a strand of coral beads with
 * small spacer beads, framed by wrapper-cloth stripes and a diamond "knot".
 * Drawn for this site; not copied from any existing textile.
 */
export function PatternBand({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const stripe = tone === "dark" ? "#55a6a2" : "#0a6f73";
  const bead = "#c8322a";
  const beadHi = "#ff8a72";
  const spacer = tone === "dark" ? "#fff4ea" : "#1f1d1c";

  return (
    <div aria-hidden="true" className={clsx("relative z-[2] w-full overflow-hidden", className)}>
      <svg className="block h-7 w-full md:h-8" preserveAspectRatio="none">
        <defs>
          <pattern id={`p-${id}`} width="96" height="32" patternUnits="userSpaceOnUse">
            <rect x="0" y="2" width="96" height="2" fill={stripe} />
            <rect x="0" y="28" width="96" height="2" fill={stripe} />
            <rect x="0" y="6" width="96" height="1" fill={stripe} opacity=".5" />
            <rect x="0" y="25" width="96" height="1" fill={stripe} opacity=".5" />
            <line x1="0" y1="16" x2="96" y2="16" stroke={spacer} strokeWidth=".75" opacity=".5" />
            {/* coral beads */}
            <ellipse cx="12" cy="16" rx="6.5" ry="5.5" fill={bead} />
            <ellipse cx="10.5" cy="14.3" rx="2" ry="1.3" fill={beadHi} opacity=".7" />
            <ellipse cx="60" cy="16" rx="6.5" ry="5.5" fill={bead} />
            <ellipse cx="58.5" cy="14.3" rx="2" ry="1.3" fill={beadHi} opacity=".7" />
            {/* spacers */}
            <circle cx="24" cy="16" r="1.8" fill={spacer} />
            <circle cx="48" cy="16" r="1.8" fill={spacer} />
            <circle cx="72" cy="16" r="1.8" fill={spacer} />
            <circle cx="90" cy="16" r="1.8" fill={spacer} />
            {/* diamond knot */}
            <path d="M36 9 L43 16 L36 23 L29 16 Z" fill="none" stroke={stripe} strokeWidth="1.6" />
            <path d="M36 13 L39 16 L36 19 L33 16 Z" fill={bead} />
            <path d="M84 11 L88 16 L84 21 L80 16 Z" fill={stripe} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#p-${id})`} />
      </svg>
    </div>
  );
}
