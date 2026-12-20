import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Code2,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  TrendingUp,
} from "lucide-react";
import {
  CERTIFICATIONS,
  CREATOR_CHANNELS,
  PROFILE,
  PROJECTS,
  VERIFIED_STATS,
} from "@/data/portfolio";
import { getPortfolioState } from "@/lib/store";
import { SocialIcon, YouTubeIcon } from "@/components/ui/BrandIcons";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { VideoGallery } from "@/components/ui/VideoGallery";

export const dynamic = "force-dynamic";

function StatIcon({ iconKey }: { iconKey: (typeof VERIFIED_STATS)[number]["iconKey"] }) {
  if (iconKey === "graduation") return <GraduationCap className="w-4 h-4" aria-hidden="true" />;
  if (iconKey === "award") return <Award className="w-4 h-4" aria-hidden="true" />;
  if (iconKey === "code") return <Code2 className="w-4 h-4" aria-hidden="true" />;
  return <TrendingUp className="w-4 h-4" aria-hidden="true" />;
}

export default async function HomePage() {
  const state = await getPortfolioState();
  const featuredVideos = state.videos.slice(0, 3);
  const flagshipCerts = CERTIFICATIONS.filter((c) => c.featured).slice(0, 6);

  return (
    <div className="page-enter">
      {/* 01 · ARCHITECTURAL HERO */}
      <section
        className="relative overflow-hidden border-b"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
      >
        <div aria-hidden="true" className="hero-dot-grid pointer-events-none absolute inset-0" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pt-8 pb-16 md:pt-10 md:pb-24">
          {/* Top Coordinate Bar */}
          <div
            className="hero-rise-1 flex flex-wrap items-center justify-between gap-3 pb-6 mb-10 md:mb-14 border-b tabular-mono text-[11px] uppercase tracking-[0.12em]"
            style={{ borderColor: "var(--border)", color: "var(--fg-subtle)" }}
          >
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span style={{ color: "var(--fg)" }}>{state.profile.availability}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{state.profile.shortLocation} · KLE BCA &apos;27</span>
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            {/* Left Monumental Typography */}
            <div className="lg:col-span-8 space-y-7 order-2 lg:order-1">
              <h1 className="hero-rise-2 text-[clamp(3rem,7.8vw,6.2rem)] font-extrabold tracking-[-0.045em] leading-[0.94]">
                <span className="block">{state.profile.firstName}</span>
                <span className="block">
                  {state.profile.lastName}
                  <span style={{ color: "var(--accent)" }}>.</span>
                </span>
              </h1>

              <p
                className="hero-rise-3 text-base sm:text-lg leading-relaxed max-w-xl"
                style={{ color: "var(--fg-muted)" }}
              >
                {state.profile.bio}
              </p>

              <div className="hero-rise-3 flex flex-wrap items-center gap-3">
                <MagneticWrap>
                  <Link
                    href="/work"
                    data-cursor="OPEN"
                    className="btn-tactile btn-primary group inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold"
                  >
                    <span>Explore Work</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </MagneticWrap>

                <MagneticWrap strength={0.14}>
                  <a
                    href={PROFILE.resumePdfPath}
                    download="Basavaraj-Anil-Chougale-Resume.pdf"
                    className="btn-tactile inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold"
                    style={{
                      borderColor: "var(--border-strong)",
                      backgroundColor: "var(--surface)",
                      color: "var(--fg)",
                    }}
                  >
                    <Download className="w-4 h-4" style={{ color: "var(--accent)" }} aria-hidden="true" />
                    <span>Resume PDF</span>
                  </a>
                </MagneticWrap>
              </div>

              {/* Dynamic Social Buttons (live from /admin) */}
              <div className="hero-rise-4 flex flex-wrap items-center gap-2 pt-2">
                {state.socials.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-tactile inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--bg)",
                      color: "var(--fg)",
                    }}
                  >
                    <span style={{ color: s.color }}>
                      <SocialIcon kind={s.kind} className="w-3.5 h-3.5" />
                    </span>
                    <span>{s.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Right Framed Studio Portrait */}
            <div className="lg:col-span-4 order-1 lg:order-2 flex justify-start lg:justify-end">
              <div className="hero-portrait-in w-full max-w-[290px] sm:max-w-[320px] rounded-xl border overflow-hidden" style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg)" }}>
                <div className="aspect-square w-full overflow-hidden p-4" style={{ backgroundColor: "var(--bg-subtle)" }}>
                  <div className="w-full h-full rounded-full overflow-hidden border" style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--surface)" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={state.profile.portrait}
                      alt={state.profile.fullName}
                      className="w-full h-full object-cover object-center scale-[1.05]"
                    />
                  </div>
                </div>
                <div
                  className="px-4 py-3 border-t flex items-center justify-between gap-2 tabular-mono text-[11px]"
                  style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
                >
                  <span className="font-semibold">BCA · IBM AI</span>
                  <span className="inline-flex items-center gap-1" style={{ color: "#059669" }}>
                    <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Monetized YT</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · HIGH-CONTRAST SWISS BENTO METRICS */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-16 md:pt-20">
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 border rounded-xl overflow-hidden" style={{ borderColor: "var(--border-strong)" }}>
            {VERIFIED_STATS.map((stat, idx) => {
              const isHeroCell = idx === 0;
              return (
                <div
                  key={stat.label}
                  className="p-6 sm:p-7 flex flex-col justify-between gap-6 border-b lg:border-b-0 odd:border-r lg:border-r last:border-r-0"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: isHeroCell ? "#111113" : "var(--surface)",
                    color: isHeroCell ? "#FAFAFA" : "var(--fg)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="tabular-mono text-[11px] uppercase tracking-wider"
                      style={{ color: isHeroCell ? "#A1A1AA" : "var(--fg-subtle)" }}
                    >
                      0{idx + 1}
                    </span>
                    <span style={{ color: isHeroCell ? "#60A5FA" : stat.color }}>
                      <StatIcon iconKey={stat.iconKey} />
                    </span>
                  </div>
                  <div>
                    <div className="text-3xl sm:text-4xl font-extrabold tracking-tight tabular-mono">
                      <AnimatedNumber
                        value={stat.value}
                        decimals={stat.decimals}
                        suffix={stat.suffix}
                      />
                    </div>
                    <div className="text-xs font-semibold mt-1">{stat.label}</div>
                    <div
                      className="text-[11px] mt-0.5"
                      style={{ color: isHeroCell ? "#A1A1AA" : "var(--fg-subtle)" }}
                    >
                      {stat.detail}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* 03 · ASYMMETRIC SELECTED WORK ROWS */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-20 md:pt-28 pb-20 md:pb-24">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 pb-6 mb-8 border-b" style={{ borderColor: "var(--border)" }}>
            <div>
              <p className="tabular-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--accent)" }}>
                01 · Selected Work
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.03em] mt-2">
                Projects &amp; Internship
              </h2>
            </div>
            <Link
              href="/work"
              className="btn-tactile group inline-flex items-center gap-1.5 text-sm font-semibold"
              style={{ color: "var(--fg)" }}
            >
              <span>View all</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="space-y-5">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 65}>
              <Link href={`/work/${project.slug}`} data-cursor="VIEW" className="group block">
                <SpotlightCard glowColor={project.accentTint} className="rounded-xl p-6 md:p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-7 space-y-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="tabular-mono text-xs font-bold" style={{ color: project.accentColor }}>
                          {project.index}
                        </span>
                        <span
                          className="rounded px-2 py-0.5 text-[11px] font-semibold"
                          style={{ backgroundColor: project.accentTint, color: project.accentColor }}
                        >
                          {project.category}
                        </span>
                        <span className="tabular-mono text-xs" style={{ color: "var(--fg-subtle)" }}>
                          {project.year}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight group-hover:underline underline-offset-4">
                        {project.title}
                      </h3>
                      <p className="text-sm sm:text-base leading-relaxed max-w-xl" style={{ color: "var(--fg-muted)" }}>
                        {project.summary}
                      </p>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border px-2.5 py-0.5 text-xs font-medium"
                            style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-subtle)" }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider pt-2" style={{ color: "var(--accent)" }}>
                        <span>Open interactive demo</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </div>
                    </div>

                    <div className="lg:col-span-5 h-48">
                      <ProjectVisual project={project} />
                    </div>
                  </div>
                </SpotlightCard>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 04 · SOLID DARK CINEMA STAGE FOR BOTH YOUTUBE CHANNELS */}
      <section className="cinema-band py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-zinc-800">
              <div>
                <p className="tabular-mono text-xs uppercase tracking-[0.14em] text-red-400">
                  02 · Creator Stage
                </p>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.03em] text-white mt-2">
                  Two YouTube Channels
                </h2>
              </div>
              <Link
                href="/creator"
                data-cursor="OPEN"
                className="btn-tactile group inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-blue-400"
              >
                <span>Explore all videos</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          {/* Both Real Channel Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CREATOR_CHANNELS.map((ch, idx) => (
              <Reveal key={ch.id} delay={idx * 65}>
                <a
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-xl border border-zinc-800 bg-zinc-950 p-5 hover:border-zinc-600 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-full overflow-hidden border border-zinc-700 shrink-0 bg-black">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={ch.avatar} alt={ch.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-white">{ch.name}</h3>
                        <span
                          className="rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                          style={{
                            backgroundColor: ch.id === "basava-career-edu" ? "rgba(239,68,68,0.16)" : "rgba(59,130,246,0.16)",
                            color: ch.id === "basava-career-edu" ? "#F87171" : "#60A5FA",
                          }}
                        >
                          {ch.badge}
                        </span>
                      </div>
                      <div className="tabular-mono text-xs text-zinc-400 mt-0.5">
                        {ch.handle} · {ch.subscribers} subscribers
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
                        {ch.description}
                      </p>
                    </div>
                    <YouTubeIcon className="w-5 h-5 shrink-0 text-zinc-500 group-hover:text-red-500 transition-colors" />
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          {/* Pure 16:9 HD Thumbnails — Click Plays Gently */}
          <Reveal>
            <VideoGallery videos={featuredVideos} columns={3} />
          </Reveal>
        </div>
      </section>

      {/* 05 · CREDENTIALS INDEX LEDGER */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-20 md:pt-28">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 pb-6 mb-2 border-b" style={{ borderColor: "var(--border)" }}>
            <div>
              <p className="tabular-mono text-xs uppercase tracking-[0.14em]" style={{ color: "#D97706" }}>
                03 · Credentials
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] mt-2">
                Verified Certifications
              </h2>
            </div>
            <Link
              href="/credentials"
              className="btn-tactile group inline-flex items-center gap-1.5 text-sm font-semibold"
              style={{ color: "var(--fg)" }}
            >
              <span>All 13 credentials</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="divide-y border-b" style={{ borderColor: "var(--border)" }}>
          {flagshipCerts.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 40}>
              <div
                className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6 px-2 transition-colors hover:bg-[var(--bg-subtle)]"
              >
                <div className="flex items-start sm:items-center gap-4 min-w-0">
                  <span className="tabular-mono text-xs shrink-0" style={{ color: "var(--fg-subtle)" }}>
                    0{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-semibold truncate">
                      {cert.title}
                    </h3>
                    <p className="text-xs" style={{ color: "var(--fg-muted)" }}>
                      {cert.issuer}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 pl-8 sm:pl-0 shrink-0">
                  {cert.credentialId && (
                    <span
                      className="rounded border px-2 py-0.5 tabular-mono text-[10px] font-medium"
                      style={{ borderColor: "var(--border-strong)", color: cert.color }}
                    >
                      {cert.credentialId}
                    </span>
                  )}
                  <span className="tabular-mono text-xs" style={{ color: "var(--fg-subtle)" }}>
                    {cert.date}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 06 · BOLD SOLID CTA BLOCK */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-20 md:pt-24">
        <Reveal>
          <div className="rounded-2xl p-8 sm:p-12 md:p-14 flex flex-col md:flex-row md:items-center justify-between gap-8" style={{ backgroundColor: "#111113", color: "#FAFAFA" }}>
            <div className="space-y-3 max-w-xl">
              <p className="tabular-mono text-xs uppercase tracking-[0.14em] text-blue-400">
                04 · Let&apos;s Work Together
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Ready to contribute on real software, data &amp; AI projects.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <MagneticWrap>
                <Link
                  href="/contact"
                  data-cursor="SEND"
                  className="btn-tactile inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 px-6 py-3 text-sm font-semibold text-white"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Contact Me</span>
                </Link>
              </MagneticWrap>
              <Link
                href="/about"
                className="btn-tactile inline-flex items-center gap-2 rounded-lg border border-zinc-700 hover:border-zinc-500 px-5 py-3 text-sm font-semibold text-white"
              >
                <span>About &amp; Skills</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
