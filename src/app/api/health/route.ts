import { NextResponse } from "next/server";
import { isAdminAuthConfigured } from "@/lib/auth";
import { getKvConfig, getStorageBackend, pingKv } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  const backend = getStorageBackend();
  const kvConfigured = Boolean(getKvConfig());
  const ping = kvConfigured ? await pingKv() : { ok: false, latencyMs: null };
  const dbConnected = backend === "upstash-kv" ? ping.ok : backend === "local-file";

  return NextResponse.json(
    {
      ok: backend !== "upstash-kv" || ping.ok,
      backend,
      dbConnected,
      dbPingMs: ping.latencyMs,
      env: {
        siteUrlConfigured: Boolean(process.env.NEXT_PUBLIC_SITE_URL?.trim()),
        adminAuthConfigured: isAdminAuthConfigured(),
        adminSecretConfigured: Boolean(
          process.env.ADMIN_SESSION_SECRET &&
            process.env.ADMIN_SESSION_SECRET.trim().length >= 16
        ),
        kvConfigured,
        youtubeApiConfigured: Boolean(process.env.YOUTUBE_API_KEY?.trim()),
        youtubeChannelConfigured: Boolean(process.env.YOUTUBE_CHANNEL_ID?.trim()),
        resendConfigured: Boolean(
          process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_TO_EMAIL?.trim()
        ),
      },
    },
    {
      status: backend === "upstash-kv" && !ping.ok ? 503 : 200,
      headers: { "Cache-Control": "no-store" },
    }
  );
}
