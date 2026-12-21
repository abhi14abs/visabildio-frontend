import { NextResponse } from "next/server";

const FALLBACK_LIGHT_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="179" height="32" viewBox="0 0 179 32" role="img" aria-label="Featured on DailyPings"><rect width="179" height="32" rx="6" fill="#ffffff" stroke="#e2e8f0"/><circle cx="16" cy="16" r="5" fill="#2563eb"/><text x="98" y="20" text-anchor="middle" fill="#0f172a" font-family="system-ui,-apple-system,sans-serif" font-size="11.5" font-weight="700">Featured on DailyPings</text></svg>`;

export async function GET() {
  try {
    const res = await fetch("https://dailypings.com/badge-light.svg", {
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
    // Fall back to clean inline light SVG if upstream blocks or fails
  }

  return new NextResponse(FALLBACK_LIGHT_SVG, {
    status: 200,
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
