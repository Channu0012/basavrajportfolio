import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getPortfolioState, getStorageBackend } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const state = await getPortfolioState();
  return NextResponse.json({
    ok: true,
    backend: getStorageBackend(),
    state,
  });
}
