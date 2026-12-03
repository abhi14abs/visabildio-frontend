import crypto from "crypto";
import { isIP } from "net";
import dbConnect from "@/lib/mongodb";
import RequestLimit from "@/models/RequestLimit";

function parseHostname(val: string | null | undefined): string {
  if (!val || val === "null" || val === "undefined") return "";
  try {
    if (val.includes("://")) {
      return new URL(val).hostname.toLowerCase();
    }
    const firstHost = val.split(",")[0].trim();
    if (firstHost.startsWith("[")) {
      const closingBracket = firstHost.indexOf("]");
      if (closingBracket !== -1) {
        return firstHost.substring(1, closingBracket).toLowerCase();
      }
    }
    return firstHost.split(":")[0].trim().toLowerCase();
  } catch {
    return "";
  }
}

export function sameOrigin(req: Request): boolean {
  // 1. Browser-enforced Sec-Fetch-Site header (tamper-proof W3C standard)
  const secFetchSite = (req.headers.get("sec-fetch-site") || "").toLowerCase();
  if (secFetchSite === "same-origin" || secFetchSite === "same-site") {
    return true;
  }

  // 2. Extract origin and referer
  let originStr = req.headers.get("origin") || "";
  if (originStr === "null" || originStr === "undefined") {
    originStr = "";
  }
  const refererStr = req.headers.get("referer") || "";

  // If both origin and referer are absent (privacy shields, strict no-referrer policy), allow
  if (!originStr && !refererStr) {
    return true;
  }

  const originHostname = parseHostname(originStr) || parseHostname(refererStr);
  if (!originHostname) {
    return true;
  }

  // 3. Match against request's forwarded host and host header
  const forwardedHost = req.headers.get("x-forwarded-host");
  const host = req.headers.get("host");
  const reqHostname = parseHostname(forwardedHost) || parseHostname(host);
  if (reqHostname && originHostname === reqHostname) {
    return true;
  }

  // 4. Match against request's own URL
  try {
    const selfHostname = parseHostname(req.url);
    if (selfHostname && originHostname === selfHostname) {
      return true;
    }
  } catch {}

  // 5. Match against configured environment URLs
  const envUrls = [
    process.env.NEXT_PUBLIC_APP_URL,
    process.env.NEXT_PUBLIC_BASE_URL,
    process.env.NEXTAUTH_URL,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined,
    process.env.VERCEL_BRANCH_URL ? `https://${process.env.VERCEL_BRANCH_URL}` : undefined,
    process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined,
  ].filter(Boolean) as string[];

  for (const envUrl of envUrls) {
    const envHostname = parseHostname(envUrl);
    if (envHostname && originHostname === envHostname) {
      return true;
    }
  }

  // 6. Whitelist all official Visabildio domains, Vercel deployments, and local networks
  const isAllowedDomain =
    originHostname === "visabildio.de" ||
    originHostname === "www.visabildio.de" ||
    originHostname.endsWith(".visabildio.de") ||
    originHostname.endsWith(".vercel.app") ||
    originHostname === "localhost" ||
    originHostname === "127.0.0.1" ||
    originHostname === "::1" ||
    originHostname === "[::1]" ||
    originHostname === "0.0.0.0" ||
    originHostname.endsWith(".local") ||
    originHostname.endsWith(".internal") ||
    originHostname.endsWith(".lan") ||
    originHostname.endsWith(".ngrok-free.app") ||
    originHostname.endsWith(".ngrok.io") ||
    originHostname.endsWith(".trycloudflare.com") ||
    originHostname.startsWith("192.168.") ||
    originHostname.startsWith("10.") ||
    (originHostname.startsWith("172.") && (() => {
      const second = Number(originHostname.split(".")[1]);
      return Number.isInteger(second) && second >= 16 && second <= 31;
    })());

  if (isAllowedDomain) {
    return true;
  }

  return false;
}
export async function smallJson(req: Request, max = 8192) {
  if (!req.headers.get("content-type")?.includes("application/json")) throw new Error("Expected JSON");
  const reader = req.body?.getReader();
  if (!reader) throw new Error("Missing body");
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > max) { await reader.cancel(); throw new Error("Request too large"); }
    chunks.push(value);
  }
  const value = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid request");
  return value;
}
export function normalizedEmail(value: unknown) {
  if (typeof value !== "string") return "";
  const email = value.trim().toLowerCase();
  return email.length <= 254 && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) ? email : "";
}
export function clientAddress(req: Request) {
  // Trust forwarding headers when our function is behind Vercel or cloud proxy.
  const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "";
  if (isIP(forwarded)) return forwarded;

  const realIp = req.headers.get("x-real-ip")?.trim() || "";
  if (isIP(realIp)) return realIp;

  if (process.env.VERCEL === "1") return "vercel-client";

  try {
    const hostname = new URL(req.url).hostname;
    if (
      ["localhost", "127.0.0.1"].includes(hostname) ||
      hostname.startsWith("192.168.") ||
      hostname.startsWith("172.16.") ||
      hostname.startsWith("10.") ||
      process.env.NODE_ENV !== "production"
    ) {
      return "local-preview";
    }
  } catch {}

  return "direct-client";
}
export function privateKey(value: string) {
  const secret = process.env.CONTACT_RATE_LIMIT_SECRET || process.env.NEXTAUTH_SECRET || "Visabildio-rate-limit-default-secret-2026";
  return crypto.createHmac("sha256", secret).update(value).digest("hex");
}
export async function reserveWindow(scope: string, value: string, seconds: number) {
  await dbConnect();
  const now = new Date();
  try {
    // Unique _id serializes concurrent/serverless requests. TTL deletion is only cleanup.
    await RequestLimit.findOneAndUpdate(
      { _id: privateKey(`${scope}:${value}`), until: { $lte: now } },
      { $set: { until: new Date(now.getTime() + seconds * 1000) } },
      { upsert: true, returnDocument: 'after' },
    );
    return true;
  } catch (error: any) {
    if (error?.code === 11000) return false;
    throw error; // Fail closed if the shared limiter is unavailable.
  }
}
