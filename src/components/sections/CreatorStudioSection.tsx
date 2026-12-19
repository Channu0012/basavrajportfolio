"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Play, X, Maximize2 } from "lucide-react";
import { SOCIAL_LINKS, type CreatorVideoItem } from "@/data/portfolio";
import { useWorld } from "@/components/providers/WorldProvider";
import type { CreatorFeedPayload } from "@/lib/youtube";

export function CreatorStudioSection({ feed }: { feed: CreatorFeedPayload }) {
  const { reducedMotion, setScrollWorld, clearManualOverride } = useWorld();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [theatreVideo, setTheatreVideo] = useState<CreatorVideoItem | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 46%",
      end: "bottom 20%",
      onEnter: () => {
        clearManualOverride();
        setScrollWorld("screen");
      },
      onEnterBack: () => {
        clearManualOverride();
        setScrollWorld("screen");
      },
      onLeaveBack: () => {
        clearManualOverride();
        setScrollWorld("paper");
      },
    });

    return () => trigger.kill();
  }, [clearManualOverride, setScrollWorld]);

  useEffect(() => {
    if (!sectionRef.current || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".yt-tile", {
        opacity: 0,
        y: 26,
        scale: 0.97,
        duration: 0.72,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".yt-grid",
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (!theatreVideo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTheatreVideo(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [theatreVideo]);

  const youtube = SOCIAL_LINKS.find((s) => s.kind === "youtube");
  const instagram = SOCIAL_LINKS.find((s) => s.kind === "instagram");

  return (
    <section
      id="creator-studio"
      ref={sectionRef}
      className="relative z-10 py-28 md:py-36 px-4 md:px-10 mx-auto max-w-[1440px] border-t"
      style={{ borderColor: "var(--hairline)" }}
    >
      {/* Clean Minimal Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
        <div>
          <span
            className="tabular-mono text-xs uppercase tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            06 · Videos
          </span>
          <h2 className="font-display-editorial text-4xl sm:text-5xl md:text-7xl mt-2">
            Basava Career Edu
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {youtube && (
            <a
              href={youtube.href}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-press cursor-pointer inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs tabular-mono uppercase tracking-wider hover:opacity-90"
              style={{
                borderColor: "var(--accent)",
                backgroundColor: "var(--accent)",
                color: "var(--accent-ink)",
              }}
            >
              <span>YouTube</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
          {instagram && (
            <a
              href={instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-press cursor-pointer inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs tabular-mono uppercase tracking-wider"
              style={{ borderColor: "var(--hairline-strong)" }}
            >
              <span>{instagram.handle}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      {/* Pure 16:9 Thumbnail Grid — Click Plays Gently Inline */}
      <div className="yt-grid grid grid-cols-1 md:grid-cols-3 gap-6">
        {feed.items.map((video) => {
          const isPlaying = activeId === video.id;

          return (
            <div
              key={video.id}
              className="yt-tile group relative aspect-video w-full rounded-2xl overflow-hidden border bg-black shadow-xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
              style={{ borderColor: "var(--hairline-strong)" }}
            >
              {isPlaying ? (
                <div className="player-reveal relative h-full w-full bg-black">
                  <iframe
                    title={video.title}
                    src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                  {/* Subtle floating player controls */}
                  <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 opacity-90 hover:opacity-100">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveId(null);
                        setTheatreVideo(video);
                      }}
                      aria-label="Open video in theatre mode"
                      className="tactile-press cursor-pointer rounded-full bg-black/75 border border-white/20 p-2 text-white backdrop-blur-md hover:bg-black"
                    >
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveId(null)}
                      aria-label="Stop video"
                      className="tactile-press cursor-pointer rounded-full bg-black/75 border border-white/20 p-2 text-white backdrop-blur-md hover:bg-black"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveId(video.id)}
                  aria-label={`Play ${video.title}`}
                  className="relative block h-full w-full cursor-pointer text-left"
                >
                  {/* Crisp pure HD YouTube thumbnail */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  />

                  {/* Subtle cinematic dim + gentle Play circle (appears cleanly on hover/focus) */}
                  <div className="absolute inset-0 bg-black/0 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-black/28 group-focus-visible:bg-black/28" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <span
                      className="flex h-16 w-16 items-center justify-center rounded-full border border-white/35 bg-black/45 text-white backdrop-blur-md shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:bg-[#FF5630] group-hover:border-[#FF5630]"
                    >
                      <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                    </span>
                  </div>

                  {/* Minimal hover-only sliding accent bar — keeps resting state pure thumbnail */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0 px-4 py-3"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(9,9,11,0.88), rgba(9,9,11,0.38) 65%, transparent)",
                    }}
                  >
                    <p className="text-xs font-medium text-white line-clamp-1">
                      {video.title}
                    </p>
                  </div>
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Gentle Expanding Theatre Modal */}
      {theatreVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={theatreVideo.title}
          onClick={() => setTheatreVideo(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/82 backdrop-blur-lg"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="modal-settle relative w-full max-w-5xl rounded-2xl overflow-hidden border border-white/15 bg-black shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setTheatreVideo(null)}
              aria-label="Close theatre player"
              className="tactile-press cursor-pointer absolute top-3 right-3 z-20 rounded-full bg-black/75 border border-white/25 p-2 text-white backdrop-blur-md hover:bg-[#FF5630] hover:border-[#FF5630]"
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
    </section>
  );
}
