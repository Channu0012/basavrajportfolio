import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import { extractYouTubeId, getPortfolioState, savePortfolioState } from "@/lib/store";

const videoInputSchema = z.object({
  urlOrId: z.string().trim().min(5).max(300),
  title: z.string().trim().min(2).max(120),
  channelId: z.enum(["basava-career-edu", "basava-tech"]),
  customThumbnail: z.string().trim().max(300).optional(),
});

const payloadSchema = z.object({
  videos: z.array(videoInputSchema).max(30),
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
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid video list." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const state = await getPortfolioState();
    const channelLookup = new Map(state.channels.map((ch) => [ch.id, ch.name]));

    const mapped = [];
    for (const v of parsed.data.videos) {
      const ytId = extractYouTubeId(v.urlOrId);
      if (!ytId) {
        return NextResponse.json(
          { ok: false, error: `Could not extract a valid YouTube ID from "${v.urlOrId}".` },
          { status: 400, headers: { "Cache-Control": "no-store" } }
        );
      }
      mapped.push({
        id: ytId,
        youtubeId: ytId,
        title: v.title,
        thumbnail:
          v.customThumbnail && (v.customThumbnail.startsWith("/") || v.customThumbnail.startsWith("https://"))
            ? v.customThumbnail
            : `https://i.ytimg.com/vi/${ytId}/maxresdefault.jpg`,
        externalUrl: `https://youtu.be/${ytId}`,
        channelId: v.channelId,
        channelName:
          channelLookup.get(v.channelId) ||
          (v.channelId === "basava-tech" ? "Basava Tech" : "Basava Career Edu"),
      });
    }

    await savePortfolioState({ ...state, videos: mapped });
    revalidatePath("/");
    revalidatePath("/creator");
    revalidatePath("/api/youtube");

    return NextResponse.json(
      { ok: true, videos: mapped },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[admin/videos] save failed:", err);
    return NextResponse.json(
      { ok: false, error: "Database save failed. Check KV connection." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
