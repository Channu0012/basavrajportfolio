import { NextResponse } from "next/server";
import { getPortfolioState } from "@/lib/store";
import { getCreatorVideos } from "@/lib/youtube";

export const dynamic = "force-dynamic";

export async function GET() {
  const state = await getPortfolioState();
  const feed = await getCreatorVideos(state.videos);
  return NextResponse.json(feed, {
    headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" },
  });
}
