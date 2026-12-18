import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/** Brand-style 1200×630 social card (PRD AC17.2). */
export const ogSize = { width: 1200, height: 630 };

export async function renderOg({
  kicker,
  title,
  sub,
}: {
  kicker: string;
  title: string;
  sub?: string;
}) {
  const [serif, sans, logo] = await Promise.all([
    readFile(join(process.cwd(), "assets/og/InstrumentSerif-Regular.ttf")),
    readFile(join(process.cwd(), "assets/og/Manrope-SemiBold.ttf")),
    readFile(join(process.cwd(), "public/brand/atamu-logo.png"), "base64"),
  ]);
  const size = title.length > 40 ? 76 : 96;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0B3638",
        color: "#FFF4EA",
        padding: "64px 72px",
        fontFamily: "Manrope",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${logo}`} width={96} height={81} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 30, letterSpacing: 4 }}>ATAMU</span>
          <span style={{ fontSize: 16, letterSpacing: 4, opacity: 0.7 }}>
            SOCIAL CLUB OF NIGERIA
          </span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 22, letterSpacing: 5, color: "#FF8A72" }}>
          {kicker.toUpperCase()}
        </span>
        <span
          style={{
            fontFamily: "Instrument Serif",
            fontSize: size,
            lineHeight: 1,
            marginTop: 18,
            maxWidth: 1000,
          }}
        >
          {title}
        </span>
        {sub && <span style={{ fontSize: 26, marginTop: 22, opacity: 0.8 }}>{sub}</span>}
      </div>
      <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
        {Array.from({ length: 28 }, (_, i) => (
          <div
            key={i}
            style={{
              width: i % 4 === 0 ? 22 : 12,
              height: i % 4 === 0 ? 18 : 12,
              borderRadius: 999,
              background: i % 4 === 0 ? "#C8322A" : "rgba(255,244,234,0.25)",
            }}
          />
        ))}
      </div>
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: "Instrument Serif", data: serif, weight: 400, style: "normal" },
        { name: "Manrope", data: sans, weight: 600, style: "normal" },
      ],
    },
  );
}
