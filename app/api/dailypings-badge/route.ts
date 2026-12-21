import { NextResponse } from "next/server";

const FALLBACK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="179" height="32" viewBox="0 0 179 32" role="img" aria-label="Featured on DailyPings"><rect width="179" height="32" rx="6" fill="#0f172a" stroke="#334155"/><text x="90" y="20" text-anchor="middle" fill="#f8fafc" font-family="system-ui,-apple-system,sans-serif" font-size="12" font-weight="600">Featured on DailyPings</text></svg>`;

export async function GET() {
  try {
    const res = await fetch("https://dailypings.com/badge.svg", {
      next: { revalidate: 86400 },
      headers: { Accept: "image/svg+xml,*/*" },
    });
    if (res.ok) {
      const svg = await res.text();
      if (svg.includes("<svg")) {
        return new NextResponse(svg, {
          status: 200,
          headers: {
            "Content-Type": "image/svg+xml; charset=utf-8",
            "Cache-Control": "public, max-age=86400, s-maxage=86400",
          },
        });
      }
    }
  } catch {
    // Fall back to clean inline SVG if upstream fails
  }

  return new NextResponse(FALLBACK_SVG, {
    status: 200,
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
