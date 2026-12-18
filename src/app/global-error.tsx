"use client";

/** Last-resort error page when the root layout itself fails (PRD AC19.2). */
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "system-ui, sans-serif",
          background: "#fff4ea",
          color: "#1f1d1c",
        }}
      >
        <main
          style={{
            minHeight: "100vh",
            display: "grid",
            placeItems: "center",
            padding: 24,
            textAlign: "center",
          }}
        >
          <div>
            <p
              style={{
                color: "#c8322a",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                fontSize: 13,
              }}
            >
              Atamu Social Club of Nigeria
            </p>
            <h1
              style={{
                fontFamily: "Georgia, serif",
                fontWeight: 400,
                fontSize: 48,
                margin: "16px 0",
              }}
            >
              Something went wrong.
            </h1>
            <button
              onClick={() => reset()}
              style={{
                background: "#c8322a",
                color: "#fff",
                border: 0,
                borderRadius: 999,
                padding: "14px 24px",
                fontSize: 16,
                cursor: "pointer",
              }}
            >
              Try again
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
