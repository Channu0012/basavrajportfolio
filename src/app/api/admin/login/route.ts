import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimitAsync } from "@/lib/rate-limit";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  getAdminCookieOptions,
  isAdminAuthConfigured,
  verifyPassword,
} from "@/lib/auth";

const loginSchema = z.object({
  password: z.string().min(1, "Enter the admin password.").max(200),
});

export async function POST(req: NextRequest) {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error: "Admin auth is not configured on the server (set ADMIN_PASSWORD_HASH).",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  const forwarded = req.headers.get("x-forwarded-for");
  const clientIp = forwarded?.split(",")[0]?.trim() || "local-client";

  const rate = await checkRateLimitAsync(`admin-login:${clientIp}`, 5, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many login attempts. Try again in ${rate.retryAfterSec}s.`,
      },
      { status: 429, headers: { "Cache-Control": "no-store" } }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Password required." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  if (!verifyPassword(parsed.data.password)) {
    return NextResponse.json(
      { ok: false, error: "Incorrect password." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const token = createSessionToken();
  const res = NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  res.cookies.set(ADMIN_COOKIE_NAME, token, getAdminCookieOptions());
  return res;
}
