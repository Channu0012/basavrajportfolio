import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import { getPortfolioState, savePortfolioState } from "@/lib/store";

const safeImageSchema = z
  .string()
  .trim()
  .max(600_000, "Profile photo is too large after compression.")
  .refine(
    (v) =>
      v.startsWith("/") ||
      v.startsWith("https://") ||
      v.startsWith("http://") ||
      v.startsWith("data:image/webp;base64,") ||
      v.startsWith("data:image/jpeg;base64,") ||
      v.startsWith("data:image/png;base64,"),
    "Portrait must be a valid image URL or uploaded WebP/JPEG/PNG image."
  );

const profileSchema = z.object({
  fullName: z.string().trim().min(2).max(80),
  firstName: z.string().trim().min(1).max(40),
  lastName: z.string().trim().min(1).max(40),
  headline: z.string().trim().min(4).max(120),
  bio: z.string().trim().min(10).max(450),
  location: z.string().trim().min(2).max(120),
  shortLocation: z.string().trim().min(2).max(60),
  phone: z.string().trim().min(4).max(32),
  email: z.string().trim().email().max(120),
  availability: z.string().trim().min(2).max(80),
  portrait: safeImageSchema,
  languages: z.array(z.string().trim().min(1).max(30)).min(1).max(10),
});

export async function PATCH(req: NextRequest) {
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

  const parsed = profileSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid profile data." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const state = await getPortfolioState();
    const next = { ...state, profile: parsed.data };
    await savePortfolioState(next);

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/contact");
    revalidatePath("/resume");

    return NextResponse.json(
      { ok: true, profile: next.profile },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[admin/profile] save failed:", err);
    return NextResponse.json(
      { ok: false, error: "Database save failed. Check KV connection." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
