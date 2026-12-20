import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Brain,
  Briefcase,
  Code2,
  Globe,
  GraduationCap,
  Layout,
  MapPin,
  Users,
  Video,
  Wrench,
} from "lucide-react";
import {
  ACHIEVEMENTS,
  EDUCATION_TIMELINE,
  PROFILE,
  SKILL_CATEGORIES,
} from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About, Education & Skills",
  description:
    "Academic background, IBM SkillsBuild internship, technical skills, and languages of Basavaraj Anil Chougale.",
};

function SkillIcon({ iconKey }: { iconKey: (typeof SKILL_CATEGORIES)[number]["iconKey"] }) {
  if (iconKey === "code") return <Code2 className="w-4 h-4" aria-hidden="true" />;
  if (iconKey === "layout") return <Layout className="w-4 h-4" aria-hidden="true" />;
  if (iconKey === "brain") return <Brain className="w-4 h-4" aria-hidden="true" />;
  if (iconKey === "wrench") return <Wrench className="w-4 h-4" aria-hidden="true" />;
  if (iconKey === "video") return <Video className="w-4 h-4" aria-hidden="true" />;
  return <Users className="w-4 h-4" aria-hidden="true" />;
}

export default function AboutPage() {
  return (
    <div className="page-enter mx-auto max-w-6xl px-4 sm:px-6 pt-12 md:pt-16 pb-8 space-y-16 md:space-y-20">
      {/* Header */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-12 border-b" style={{ borderColor: "var(--border)" }}>
        <div className="md:col-span-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
            About Me
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Student by training, builder &amp; educator in practice.
          </h1>
          <p className="text-base leading-relaxed max-w-2xl" style={{ color: "var(--fg-muted)" }}>
            I&apos;m {PROFILE.fullName}, a final-year BCA student at KLE&apos;s SSMS BCA College, Athani. I combine foundational computer science (Java, Python, HTML/CSS, and Data Analytics with AI) with running two Kannada educational YouTube channels—<strong>Basava Career Edu</strong> (monetized) and <strong>Basava Tech</strong>.
          </p>
          <div className="flex flex-wrap gap-3 pt-1 text-xs font-medium" style={{ color: "var(--fg-muted)" }}>
            <span className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1" style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}>
              <MapPin className="w-3.5 h-3.5" style={{ color: "var(--accent)" }} aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1" style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}>
              <Globe className="w-3.5 h-3.5" style={{ color: "#10B981" }} aria-hidden="true" />
              <span>{PROFILE.languages.join(" · ")}</span>
            </span>
          </div>
        </div>
        <div className="md:col-span-4 flex justify-center md:justify-end">
          <div className="w-52 h-52 rounded-2xl overflow-hidden border p-2 shadow-lg" style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}>
            <div className="w-full h-full rounded-xl overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PROFILE.portrait}
                alt={PROFILE.fullName}
                className="w-full h-full object-cover object-center scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Education & Experience Timeline */}
      <section className="space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
            Journey
          </p>
          <h2 className="text-3xl font-bold tracking-tight mt-1">
            Education &amp; Experience
          </h2>
        </div>

        <div className="space-y-4">
          {EDUCATION_TIMELINE.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 60}>
              <article className="pro-card pro-card-hover rounded-2xl p-6 flex flex-col md:flex-row gap-5 md:items-start">
                <div className="flex items-center gap-3 md:w-56 shrink-0">
                  <span
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: item.bgTint, color: item.color }}
                  >
                    {item.kind === "education" && <GraduationCap className="w-5 h-5" aria-hidden="true" />}
                    {item.kind === "internship" && <Briefcase className="w-5 h-5" aria-hidden="true" />}
                    {item.kind === "creator" && <Video className="w-5 h-5" aria-hidden="true" />}
                  </span>
                  <div>
                    <div className="text-xs font-semibold tabular-mono" style={{ color: item.color }}>
                      {item.period}
                    </div>
                    <div
                      className="inline-block mt-1 rounded-md px-2 py-0.5 text-[11px] font-semibold"
                      style={{ backgroundColor: item.bgTint, color: item.color }}
                    >
                      {item.score}
                    </div>
                  </div>
                </div>

                <div className="flex-1 space-y-1.5">
                  <h3 className="text-lg font-bold tracking-tight">{item.degree}</h3>
                  <p className="text-sm font-medium" style={{ color: "var(--fg-muted)" }}>
                    {item.institution}
                  </p>
                  <p className="text-sm leading-relaxed pt-1" style={{ color: "var(--fg-subtle)" }}>
                    {item.highlight}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Skills Matrix */}
      <section className="space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#7C3AED" }}>
            Capabilities
          </p>
          <h2 className="text-3xl font-bold tracking-tight mt-1">
            Technical Skills &amp; Tools
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <Reveal key={cat.id} delay={idx * 55}>
              <div className="pro-card pro-card-hover rounded-2xl p-6 h-full space-y-4">
                <div className="flex items-center gap-3">
                  <span
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: cat.bgTint, color: cat.color }}
                  >
                    <SkillIcon iconKey={cat.iconKey} />
                  </span>
                  <div>
                    <h3 className="text-base font-bold">{cat.title}</h3>
                    <p className="text-xs" style={{ color: "var(--fg-subtle)" }}>
                      {cat.subtitle}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border px-2.5 py-1 text-xs font-medium"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--bg-subtle)",
                      }}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight">Key Achievements</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ACHIEVEMENTS.map((ach, idx) => (
            <Reveal key={ach.title} delay={idx * 60}>
              <div className="pro-card rounded-2xl p-5 h-full space-y-1.5">
                <span
                  className="inline-block rounded-md px-2 py-0.5 text-[11px] font-semibold"
                  style={{ backgroundColor: ach.bgTint, color: ach.color }}
                >
                  {ach.subtitle}
                </span>
                <h3 className="text-base font-bold pt-1">{ach.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                  {ach.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          href="/work"
          className="btn-tactile btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
        >
          <span>See Projects</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
        <Link
          href="/credentials"
          className="btn-tactile inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold"
          style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--surface)" }}
        >
          <span>View 13 Certificates</span>
        </Link>
      </div>
    </div>
  );
}
