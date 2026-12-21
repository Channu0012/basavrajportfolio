import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import { getPortfolioState, hexToTint, savePortfolioState } from "@/lib/store";

const safeHrefSchema = z
  .string()
  .trim()
  .min(1)
  .max(400)
  .refine(
    (v) =>
      v.startsWith("https://") ||
      v.startsWith("http://") ||
      v.startsWith("mailto:") ||
      v.startsWith("tel:"),
    "URL must start with https://, http://, mailto:, or tel:"
  );

const socialItemSchema = z.object({
  id: z.string().trim().min(1).max(60),
  label: z.string().trim().min(1).max(40),
  handle: z.string().trim().min(1).max(60),
  href: safeHrefSchema,
  kind: z.enum([
    "linkedin",
    "youtube",
    "instagram",
    "github",
    "twitter",
    "globe",
    "email",
    "whatsapp",
  ]),
  color: z.string().trim().regex(/^#[0-9a-fA-F]{6}$/, "Color must be hex (#RRGGBB)."),
});

const payloadSchema = z.object({
  socials: z.array(socialItemSchema).max(20),
});

export async function PUT(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const parsed = payloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid social links." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const state = await getPortfolioState();
    const socials = parsed.data.socials.map((s) => ({
      ...s,
      bgTint: hexToTint(s.color),
    }));

    await savePortfolioState({ ...state, socials });
    revalidatePath("/");
    revalidatePath("/contact");
    revalidatePath("/creator");
    revalidatePath("/resume");

    return NextResponse.json(
      { ok: true, socials },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[admin/socials] save failed:", err);
    return NextResponse.json(
      { ok: false, error: "Database save failed. Check KV connection." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
