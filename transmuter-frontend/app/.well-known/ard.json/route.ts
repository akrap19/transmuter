import { NextResponse } from "next/server";
import { ardManifest } from "@/lib/seo/ard";

export const dynamic = "force-static";

export function GET() {
  return new NextResponse(JSON.stringify(ardManifest), {
    headers: {
      "content-type": "application/ard+json; charset=utf-8",
      "cache-control": "public, max-age=3600, stale-while-revalidate=86400",
      "access-control-allow-origin": "*",
    },
  });
}
