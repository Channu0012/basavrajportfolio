import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import { getPortfolioState, hexToTint, savePortfolioState } from "@/lib/store";

const skillCategorySchema = z.object({
  id: z.string().trim().min(1).max(60),
  title: z.string().trim().min(1).max(40),
  subtitle: z.string().trim().min(1).max(60),
  iconKey: z.enum(["code", "layout", "brain", "wrench", "video", "users"]),
  color: z.string().trim().regex(/^#[0-9a-fA-F]{6}$/),
  items: z.array(z.string().trim().min(1).max(40)).max(24),
});

const payloadSchema = z.object({
  skills: z.array(skillCategorySchema).max(16),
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
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid skills data." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const state = await getPortfolioState();
    const skills = parsed.data.skills.map((cat) => ({
      ...cat,
      bgTint: hexToTint(cat.color),
    }));

    await savePortfolioState({ ...state, skills });
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/resume");

    return NextResponse.json(
      { ok: true, skills },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[admin/skills] save failed:", err);
    return NextResponse.json(
      { ok: false, error: "Database save failed. Check KV connection." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
