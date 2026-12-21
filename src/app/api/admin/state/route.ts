import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getKvConfig, getPortfolioState, getStorageBackend, pingKv } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const state = await getPortfolioState();
  const backend = getStorageBackend();
  const ping = getKvConfig() ? await pingKv() : { ok: false, latencyMs: null };
  return NextResponse.json(
    {
      ok: true,
      backend,
      dbConnected: backend === "upstash-kv" ? ping.ok : backend === "local-file",
      dbPingMs: ping.latencyMs,
      state,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
