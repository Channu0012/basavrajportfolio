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
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const parsed = payloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid video list." },
      { status: 400 }
    );
  }

  const mapped = [];
  for (const v of parsed.data.videos) {
    const ytId = extractYouTubeId(v.urlOrId);
    if (!ytId) {
      return NextResponse.json(
        { ok: false, error: `Could not extract a valid YouTube ID from "${v.urlOrId}".` },
        { status: 400 }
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
        v.channelId === "basava-tech" ? "Basava Tech" : "Basava Career Edu",
    });
  }

  const state = await getPortfolioState();
  await savePortfolioState({ ...state, videos: mapped });
  revalidatePath("/");
  revalidatePath("/creator");

  return NextResponse.json({ ok: true, videos: mapped });
}
