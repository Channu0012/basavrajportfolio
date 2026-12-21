"use client";

import { useEffect, useState } from "react";
import { Play, X, Maximize2 } from "lucide-react";
import { CREATOR_CHANNELS, type CreatorChannel, type CreatorVideoItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface VideoGalleryProps {
  videos: CreatorVideoItem[];
  channels?: CreatorChannel[];
  showFilters?: boolean;
  columns?: 2 | 3;
}

export function VideoGallery({
  videos,
  channels = CREATOR_CHANNELS,
  showFilters = false,
  columns = 3,
}: VideoGalleryProps) {
  const [filter, setFilter] = useState<"all" | "basava-career-edu" | "basava-tech">("all");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [theatreVideo, setTheatreVideo] = useState<CreatorVideoItem | null>(null);

  const visible =
    filter === "all" ? videos : videos.filter((v) => v.channelId === filter);

  useEffect(() => {
    if (!theatreVideo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTheatreVideo(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [theatreVideo]);

  return (
    <div className="space-y-6">
      {showFilters && (
        <div
          role="tablist"
          aria-label="Filter videos by channel"
          className="flex flex-wrap gap-2"
        >
          {[
            { id: "all" as const, label: `All Videos (${videos.length})` },
            ...channels.map((ch) => ({
              id: ch.id,
              label: `${ch.name} (${videos.filter((v) => v.channelId === ch.id).length})`,
            })),
          ].map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(tab.id);
                  setActiveId(null);
                }}
                className="btn-tactile cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium"
                style={{
                  borderColor: active ? "var(--accent)" : "var(--border)",
                  backgroundColor: active ? "var(--accent)" : "var(--surface)",
                  color: active ? "#ffffff" : "var(--fg-muted)",
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Pure 16:9 HD Thumbnail Grid — Click Plays Gently Inline */}
      <div
        className={cn(
          "grid grid-cols-1 gap-5",
          columns === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2"
        )}
      >
        {visible.map((video) => {
          const isPlaying = activeId === video.id;

          return (
            <div
              key={video.id}
              className="group relative aspect-video w-full rounded-2xl overflow-hidden border bg-black shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-xl"
              style={{ borderColor: "var(--border)" }}
            >
              {isPlaying ? (
                <div className="player-fade relative h-full w-full bg-black">
                  <iframe
                    title={video.title}
                    src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                  <div className="absolute top-2.5 right-2.5 z-20 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveId(null);
                        setTheatreVideo(video);
                      }}
                      aria-label="Expand video"
                      className="btn-tactile rounded-full bg-zinc-950/90 border border-white/25 p-1.5 text-white hover:bg-black"
                    >
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveId(null)}
                      aria-label="Close video"
                      className="btn-tactile rounded-full bg-zinc-950/90 border border-white/25 p-1.5 text-white hover:bg-black"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveId(video.id)}
                  data-cursor="PLAY"
                  aria-label={`Play ${video.title}`}
                  className="relative block h-full w-full cursor-pointer text-left"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                  />

                  <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/22" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-13 w-13 items-center justify-center rounded-full border border-white/40 bg-zinc-950/85 text-white shadow-lg transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:bg-[#DC2626] group-hover:border-[#DC2626]">
                      <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Clean Theatre Modal */}
      {theatreVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={theatreVideo.title}
          onClick={() => setTheatreVideo(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/88"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="modal-in relative w-full max-w-5xl rounded-2xl overflow-hidden border border-white/15 bg-black shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setTheatreVideo(null)}
              aria-label="Close theatre player"
              className="btn-tactile absolute top-3 right-3 z-20 rounded-full bg-zinc-950/90 border border-white/25 p-2 text-white hover:bg-[#DC2626] hover:border-[#DC2626]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
            <div className="aspect-video w-full">
              <iframe
                title={theatreVideo.title}
                src={`https://www.youtube-nocookie.com/embed/${theatreVideo.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
