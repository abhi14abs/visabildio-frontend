import { ImageResponse } from "next/og";

export const alt = "Visabildio — AI Passport & Visa Photo Maker Online";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        background: "linear-gradient(135deg, #0b132b 0%, #0f172a 50%, #1e293b 100%)",
        color: "#ffffff",
        padding: "60px 80px",
        justifyContent: "space-between",
        fontFamily: "sans-serif",
      }}
    >
      {/* Top Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              background: "#2563eb",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            A
          </div>
          <span style={{ fontSize: 32, fontWeight: 800, letterSpacing: -0.5 }}>
            Abhi<span style={{ color: "#38bdf8" }}>Visa</span>.com
          </span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(16, 185, 129, 0.15)",
            border: "1px solid rgba(16, 185, 129, 0.4)",
            padding: "8px 18px",
            borderRadius: 999,
            color: "#34d399",
            fontSize: 18,
            fontWeight: 700,
          }}
        >
          ✓ 100% Embassy Acceptance Guaranteed
        </div>
      </div>

      {/* Main Headline */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div
          style={{
            fontSize: 66,
            fontWeight: 800,
            letterSpacing: -2,
            lineHeight: 1.1,
            color: "#ffffff",
          }}
        >
          Official Passport &amp; Visa Photos.
        </div>
        <div
          style={{
            fontSize: 42,
            fontWeight: 700,
            letterSpacing: -1,
            color: "#38bdf8",
          }}
        >
          AI Biometric Framing &bull; 70+ Countries &bull; 30 Seconds
        </div>
      </div>

      {/* Footer Info */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid rgba(255, 255, 255, 0.12)",
          paddingTop: 30,
          fontSize: 22,
          color: "#94a3b8",
        }}
      >
        <span>ICAO Doc 9303 Compliant &bull; 300 DPI Digital &bull; 4&times;6&Prime; Printable Sheet</span>
        <div
          style={{
            background: "#2563eb",
            color: "#ffffff",
            padding: "14px 28px",
            borderRadius: 12,
            fontWeight: 700,
            fontSize: 22,
          }}
        >
          Create Photo Now &rarr;
        </div>
      </div>
    </div>,
    size
  );
}
