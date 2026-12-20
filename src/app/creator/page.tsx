import type { Metadata } from "next";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { InstagramIcon, YouTubeIcon } from "@/components/ui/BrandIcons";
import { CREATOR_CHANNELS, SOCIAL_LINKS } from "@/data/portfolio";
import { getCreatorVideos } from "@/lib/youtube";
import { Reveal } from "@/components/ui/Reveal";
import { VideoGallery } from "@/components/ui/VideoGallery";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Creator Channels & Videos",
  description:
    "Watch Kannada educational and tech videos from Basava Career Edu (Monetized) and Basava Tech, plus @basava_storylines on Instagram.",
};

export default async function CreatorPage() {
  const feed = await getCreatorVideos();
  const instagram = SOCIAL_LINKS.find((s) => s.kind === "instagram");

  return (
    <div className="page-enter mx-auto max-w-6xl px-4 sm:px-6 pt-12 md:pt-16 pb-8 space-y-14">
      <header className="space-y-3 pb-8 border-b" style={{ borderColor: "var(--border)" }}>
        <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#EF4444" }}>
          YouTube &amp; Content Creation
        </p>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Creator Channels
        </h1>
        <p className="text-base max-w-2xl" style={{ color: "var(--fg-muted)" }}>
          Running two Kannada YouTube channels—<strong>Basava Career Edu</strong> (monetized) and <strong>Basava Tech</strong>—plus short-form storytelling on Instagram.
        </p>
      </header>

      {/* Channel Showcase Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {CREATOR_CHANNELS.map((ch, idx) => (
          <Reveal key={ch.id} delay={idx * 70}>
            <article className="pro-card pro-card-hover rounded-2xl p-6 h-full flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden border shrink-0 bg-black" style={{ borderColor: "var(--border)" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={ch.avatar}
                      alt={ch.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-xl font-bold tracking-tight">{ch.name}</h2>
                      <span
                        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                        style={{ backgroundColor: ch.accentTint, color: ch.accentColor }}
                      >
                        <BadgeCheck className="w-3 h-3" aria-hidden="true" />
                        <span>{ch.badge}</span>
                      </span>
                    </div>
                    <p className="text-xs mt-1 tabular-mono" style={{ color: "var(--fg-subtle)" }}>
                      {ch.handle} · {ch.subscribers} subscribers
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                  {ch.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {ch.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-lg border px-2.5 py-1 text-xs font-medium"
                      style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-subtle)" }}
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={ch.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
                style={{
                  backgroundColor:
                    ch.id === "basava-career-edu" ? "#DC2626" : "#2563EB",
                }}
              >
                <YouTubeIcon className="w-4 h-4" />
                <span>Visit {ch.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </article>
          </Reveal>
        ))}
      </section>

      {/* Pure Thumbnail Gallery with Channel Filter */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Videos
            </h2>
            <p className="text-sm mt-1" style={{ color: "var(--fg-muted)" }}>
              Click any thumbnail to watch smoothly right here.
            </p>
          </div>
        </div>

        <VideoGallery videos={feed.items} showFilters columns={3} />
      </section>

      {/* Instagram Strip */}
      {instagram && (
        <Reveal>
          <a
            href={instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            className="pro-card pro-card-hover rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <span
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: instagram.bgTint, color: instagram.color }}
              >
                <InstagramIcon className="w-6 h-6" />
              </span>
              <div>
                <h3 className="text-base font-bold">{instagram.handle}</h3>
                <p className="text-sm" style={{ color: "var(--fg-muted)" }}>
                  Short-form reels, visual storytelling, and behind-the-scenes edits on Instagram.
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold shrink-0" style={{ color: instagram.color }}>
              <span>Follow on Instagram</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </a>
        </Reveal>
      )}
    </div>
  );
}
