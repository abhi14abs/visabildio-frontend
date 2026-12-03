import { ImageResponse } from "next/og";

export const alt = "visabildio.de — Biometric Passport & Visa Photo Maker Online";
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
        background: "linear-gradient(135deg, #090d16 0%, #111827 55%, #1e1b4b 100%)",
        color: "#ffffff",
        padding: "60px 80px",
        justifyContent: "space-between",
        fontFamily: "sans-serif",
      }}
    >
      {/* Top Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: "#090d16",
              border: "2px solid #6366f1",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="42" height="42" viewBox="0 0 64 64" fill="none">
              <path d="M11 20V13.5A2.5 2.5 0 0 1 13.5 11H20" stroke="#22D3EE" strokeWidth="4.2" strokeLinecap="round" />
              <path d="M53 20V13.5A2.5 2.5 0 0 0 50.5 11H44" stroke="#22D3EE" strokeWidth="4.2" strokeLinecap="round" />
              <path d="M11 44V50.5A2.5 2.5 0 0 0 13.5 53H20" stroke="#22D3EE" strokeWidth="4.2" strokeLinecap="round" />
              <path d="M53 44V50.5A2.5 2.5 0 0 1 50.5 53H44" stroke="#22D3EE" strokeWidth="4.2" strokeLinecap="round" />
              <circle cx="32" cy="24" r="7.5" fill="#FFFFFF" />
              <path d="M18.5 46.5C18.5 38.2 24.5 34.5 32 34.5C39.5 34.5 45.5 38.2 45.5 46.5C45.5 47.6 44.6 48.5 43.5 48.5H20.5C19.4 48.5 18.5 47.6 18.5 46.5Z" fill="#FFFFFF" />
              <circle cx="49" cy="49" r="11" fill="#FF5722" stroke="#090D16" strokeWidth="3.2" />
              <path d="M44.5 49L47.5 52L53.8 45.7" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span style={{ fontSize: 34, fontWeight: 800, letterSpacing: -0.8 }}>
            visabildio<span style={{ color: "#ff5722" }}>.de</span>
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
            fontSize: 40,
            fontWeight: 700,
            letterSpacing: -1,
            color: "#22d3ee",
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
            background: "#ff5722",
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
