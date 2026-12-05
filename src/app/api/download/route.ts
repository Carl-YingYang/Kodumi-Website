import { NextResponse } from "next/server";
import { RELEASE } from "@/config/release";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * GET /api/download
 *
 * Server-side redirect to the official APK release asset.
 *
 * Security model:
 * - The real APK URL lives ONLY in `src/config/release.ts` (server-only).
 * - The frontend button merely links to this internal route, so the URL
 *   is never present in the client HTML/JS bundle and cannot be altered
 *   from the browser.
 * - `no-store` prevents CDNs/browsers from caching the redirect, so URL
 *   changes propagate instantly on Vercel deploys.
 */
export function GET() {
  return NextResponse.redirect(RELEASE.apkUrl, {
    status: 302,
    headers: {
      "Cache-Control": "no-store, max-age=0",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
