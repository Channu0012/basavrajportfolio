import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Briefcase,
  Code2,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  TrendingUp,
  Sparkles,
} from "lucide-react";
import {
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from "@/components/ui/BrandIcons";
import {
  CERTIFICATIONS,
  CREATOR_CHANNELS,
  PROFILE,
  PROJECTS,
  SOCIAL_LINKS,
  VERIFIED_STATS,
} from "@/data/portfolio";
import { getCreatorVideos } from "@/lib/youtube";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { VideoGallery } from "@/components/ui/VideoGallery";

export const revalidate = 3600;

function StatIcon({ iconKey }: { iconKey: (typeof VERIFIED_STATS)[number]["iconKey"] }) {
  if (iconKey === "graduation") return <GraduationCap className="w-4 h-4" aria-hidden="true" />;
  if (iconKey === "award") return <Award className="w-4 h-4" aria-hidden="true" />;
  if (iconKey === "code") return <Code2 className="w-4 h-4" aria-hidden="true" />;
  return <TrendingUp className="w-4 h-4" aria-hidden="true" />;
}

export default async function HomePage() {
  const feed = await getCreatorVideos();
  const featuredVideos = feed.items.slice(0, 3);
  const flagshipCerts = CERTIFICATIONS.filter((c) => c.featured).slice(0, 4);

  return (
    <div className="page-enter">
      {/* HERO */}
      <section className="relative overflow-hidden border-b" style={{ borderColor: "var(--border)" }}>
        <div
          aria-hidden="true"
          className="hero-dot-grid pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full blur-3xl opacity-25"
          style={{
            background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
          }}
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 pt-14 pb-16 md:pt-20 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium shadow-2xs"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{PROFILE.availability}</span>
                <span style={{ color: "var(--fg-subtle)" }}>·</span>
                <span className="inline-flex items-center gap-1" style={{ color: "var(--fg-muted)" }}>
                  <MapPin className="w-3 h-3" aria-hidden="true" />
                  <span>{PROFILE.shortLocation}</span>
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.035em] leading-[1.06]">
                {PROFILE.firstName}{" "}
                <span style={{ color: "var(--accent)" }}>{PROFILE.lastName}</span>
              </h1>

              <p className="text-lg sm:text-xl font-medium tracking-tight" style={{ color: "var(--fg)" }}>
                {PROFILE.headline}
              </p>

              <p className="text-base leading-relaxed max-w-xl" style={{ color: "var(--fg-muted)" }}>
                {PROFILE.bio}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/work"
                  className="btn-tactile btn-primary group inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>

                <a
                  href={PROFILE.resumePdfPath}
                  download="Basavaraj-Anil-Chougale-Resume.pdf"
                  className="btn-tactile inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold"
                  style={{
                    borderColor: "var(--border-strong)",
                    backgroundColor: "var(--surface)",
                    color: "var(--fg)",
                  }}
                >
                  <Download className="w-4 h-4" style={{ color: "var(--accent)" }} aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>

              {/* Crisp Icon Social Strip */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="btn-tactile inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--surface)",
                      color: "var(--fg-muted)",
                    }}
                  >
                    <span style={{ color: s.color }}>
                      {s.kind === "linkedin" && <LinkedInIcon className="w-3.5 h-3.5" />}
                      {s.kind === "youtube" && <YouTubeIcon className="w-3.5 h-3.5" />}
                      {s.kind === "instagram" && <InstagramIcon className="w-3.5 h-3.5" />}
                    </span>
                    <span>{s.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Right Clean Portrait Frame */}
            <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="relative w-[240px] sm:w-[290px] md:w-[320px]">
                <div
                  className="aspect-square w-full rounded-full p-2 border shadow-xl"
                  style={{
                    borderColor: "var(--border-strong)",
                    backgroundColor: "var(--surface)",
                  }}
                >
                  <div className="w-full h-full rounded-full overflow-hidden bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={PROFILE.portrait}
                      alt={PROFILE.fullName}
                      className="w-full h-full object-cover object-center scale-[1.04]"
                    />
                  </div>
                </div>

                {/* Tasteful floating verified badges (clear of face) */}
                <div
                  className="badge-float-a hidden sm:flex items-center gap-2 absolute sm:-left-4 xl:-left-6 bottom-8 rounded-xl border px-3 py-2 shadow-lg"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface)",
                  }}
                >
                  <span
                    className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: "rgba(16, 185, 129, 0.12)", color: "#10B981" }}
                  >
                    <BadgeCheck className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-[11px] font-semibold">Monetized YT</div>
                    <div className="text-[10px]" style={{ color: "var(--fg-subtle)" }}>
                      2 Channels
                    </div>
                  </div>
                </div>

                <div
                  className="badge-float-b hidden sm:flex items-center gap-2 absolute sm:-right-2 xl:-right-4 top-6 rounded-xl border px-3 py-2 shadow-lg"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface)",
                  }}
                >
                  <span
                    className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: "rgba(124, 58, 237, 0.12)", color: "#7C3AED" }}
                  >
                    <Briefcase className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-[11px] font-semibold">IBM SkillsBuild</div>
                    <div className="text-[10px]" style={{ color: "var(--fg-subtle)" }}>
                      Data &amp; AI Intern
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VERIFIED STATS STRIP */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 -mt-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {VERIFIED_STATS.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 60}>
              <div className="pro-card pro-card-hover rounded-2xl p-5 h-full">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: stat.bgTint, color: stat.color }}
                  >
                    <StatIcon iconKey={stat.iconKey} />
                  </span>
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold tracking-tight tabular-mono">
                  <AnimatedNumber
                    value={stat.value}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                  />
                </div>
                <div className="text-xs font-semibold mt-1">{stat.label}</div>
                <div className="text-[11px] mt-0.5" style={{ color: "var(--fg-subtle)" }}>
                  {stat.detail}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SELECTED PROJECTS */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-20 md:pt-24">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                Projects &amp; Internship
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-1">
                Selected Work
              </h2>
            </div>
            <Link
              href="/work"
              className="btn-tactile group inline-flex items-center gap-1.5 text-sm font-semibold"
              style={{ color: "var(--accent)" }}
            >
              <span>All case studies</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 70}>
              <Link href={`/work/${project.slug}`} className="group block h-full">
                <article className="pro-card pro-card-hover rounded-2xl p-5 h-full flex flex-col justify-between gap-5">
                  <div className="space-y-4">
                    <div className="h-44">
                      <ProjectVisual project={project} />
                    </div>
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold"
                          style={{
                            backgroundColor: project.accentTint,
                            color: project.accentColor,
                          }}
                        >
                          {project.category}
                        </span>
                        <span className="text-xs tabular-mono" style={{ color: "var(--fg-subtle)" }}>
                          {project.year}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold tracking-tight mt-2.5 group-hover:underline underline-offset-4">
                        {project.title}
                      </h3>
                      <p className="text-sm mt-1.5 leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t text-xs font-semibold" style={{ borderColor: "var(--border)", color: "var(--accent)" }}>
                    <span>Open interactive demo</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </div>
                </article>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CREATOR CHANNELS & PURE THUMBNAIL VIDEOS */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-20 md:pt-24">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#EF4444" }}>
                Content Creation
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-1">
                Two YouTube Channels
              </h2>
            </div>
            <Link
              href="/creator"
              className="btn-tactile group inline-flex items-center gap-1.5 text-sm font-semibold"
              style={{ color: "var(--accent)" }}
            >
              <span>All videos &amp; channels</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {/* Both Channel Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {CREATOR_CHANNELS.map((ch, idx) => (
            <Reveal key={ch.id} delay={idx * 70}>
              <a
                href={ch.href}
                target="_blank"
                rel="noopener noreferrer"
                className="pro-card pro-card-hover group rounded-2xl p-5 flex items-start gap-4 h-full"
              >
                <div className="w-14 h-14 rounded-full overflow-hidden border shrink-0 bg-black" style={{ borderColor: "var(--border)" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={ch.avatar}
                    alt={ch.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold tracking-tight">{ch.name}</h3>
                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                      style={{ backgroundColor: ch.accentTint, color: ch.accentColor }}
                    >
                      {ch.badge}
                    </span>
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: "var(--fg-subtle)" }}>
                    {ch.handle} · {ch.subscribers} subscribers
                  </div>
                  <p className="text-xs sm:text-sm mt-2 leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                    {ch.description}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
            </Reveal>
          ))}
        </div>

        {/* Pure 16:9 HD Thumbnails — Click Plays Gently */}
        <Reveal>
          <VideoGallery videos={featuredVideos} columns={3} />
        </Reveal>
      </section>

      {/* CREDENTIALS SNAPSHOT */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-20 md:pt-24">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#D97706" }}>
                Verified Learning
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-1">
                Featured Certifications
              </h2>
            </div>
            <Link
              href="/credentials"
              className="btn-tactile group inline-flex items-center gap-1.5 text-sm font-semibold"
              style={{ color: "var(--accent)" }}
            >
              <span>View all 13 credentials</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {flagshipCerts.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 60}>
              <div className="pro-card pro-card-hover rounded-2xl p-5 flex items-start gap-4 h-full">
                <span
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: cert.bgTint, color: cert.color }}
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-medium" style={{ color: cert.color }}>
                    {cert.date}
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold leading-snug mt-0.5">
                    {cert.title}
                  </h3>
                  <p className="text-xs mt-1" style={{ color: "var(--fg-muted)" }}>
                    {cert.issuer}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CLEAN CONTACT CTA BANNER */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-20 md:pt-24">
        <Reveal>
          <div
            className="pro-card rounded-3xl p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6"
            style={{
              background:
                "linear-gradient(135deg, var(--accent-soft) 0%, var(--surface) 60%)",
            }}
          >
            <div className="space-y-2 max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Looking for an entry-level developer or collaborator?
              </h2>
              <p className="text-sm sm:text-base" style={{ color: "var(--fg-muted)" }}>
                Available for software development, data analytics, AI roles, and educational content collaborations.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact"
                className="btn-tactile btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Contact Me</span>
              </Link>
              <Link
                href="/about"
                className="btn-tactile inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--surface)",
                }}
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
