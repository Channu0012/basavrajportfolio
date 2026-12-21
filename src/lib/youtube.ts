import {
  CREATOR_VIDEOS_SEED,
  type CreatorVideoItem,
} from "@/data/portfolio";

interface YouTubePlaylistResponse {
  items?: Array<{
    snippet?: {
      title?: string;
      resourceId?: { videoId?: string };
    };
  }>;
}

export interface CreatorFeedPayload {
  items: CreatorVideoItem[];
  isLiveApi: boolean;
}

function resolveUploadsPlaylistId(channelId: string): string {
  if (channelId.startsWith("UC") && channelId.length > 4) {
    return `UU${channelId.slice(2)}`;
  }
  return channelId;
}

export async function getCreatorVideos(
  dbVideos?: CreatorVideoItem[]
): Promise<CreatorFeedPayload> {
  const baseVideos =
    Array.isArray(dbVideos) && dbVideos.length > 0 ? dbVideos : CREATOR_VIDEOS_SEED;
  const apiKey = process.env.YOUTUBE_API_KEY?.trim();
  const channelId = process.env.YOUTUBE_CHANNEL_ID?.trim();

  if (!apiKey || !channelId) {
    return {
      items: baseVideos,
      isLiveApi: false,
    };
  }

  try {
    const uploadsId = resolveUploadsPlaylistId(channelId);
    const endpoint = new URL("https://www.googleapis.com/youtube/v3/playlistItems");
    endpoint.searchParams.set("part", "snippet");
    endpoint.searchParams.set("playlistId", uploadsId);
    endpoint.searchParams.set("maxResults", "6");
    endpoint.searchParams.set("key", apiKey);

    const response = await fetch(endpoint.toString(), {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`YouTube API responded with ${response.status}`);
    }

    const data = (await response.json()) as YouTubePlaylistResponse;
    const rawItems = data.items ?? [];

    const mapped: CreatorVideoItem[] = rawItems
      .map((entry): CreatorVideoItem | null => {
        const videoId = entry.snippet?.resourceId?.videoId;
        const title = entry.snippet?.title;
        if (!videoId || !title) return null;

        return {
          id: videoId,
          youtubeId: videoId,
          title,
          thumbnail: `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
          externalUrl: `https://youtu.be/${videoId}`,
          channelId: "basava-career-edu",
          channelName: "Basava Career Edu",
        };
      })
      .filter((item): item is CreatorVideoItem => item !== null);

    // Deduplicate while keeping live uploads first and retaining curated/other-channel videos
    const seen = new Set(mapped.map((v) => v.youtubeId));
    const extras = baseVideos.filter((v) => !seen.has(v.youtubeId));
    const merged = [...mapped, ...extras];

    return {
      items: merged.length > 0 ? merged : baseVideos,
      isLiveApi: mapped.length > 0,
    };
  } catch {
    return {
      items: baseVideos,
      isLiveApi: false,
    };
  }
}
