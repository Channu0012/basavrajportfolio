import { NextResponse } from "next/server";
import { getCreatorVideos } from "@/lib/youtube";

export const revalidate = 3600;

export async function GET() {
  const feed = await getCreatorVideos();
  return NextResponse.json(feed);
}
