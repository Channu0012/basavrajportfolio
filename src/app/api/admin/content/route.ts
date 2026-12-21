import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import { getPortfolioState, hexToTint, savePortfolioState } from "@/lib/store";

const hexSchema = z
  .string()
  .trim()
  .regex(/^#[0-9a-fA-F]{6}$/, "Color must be hex (#RRGGBB).");

const safeUrlSchema = z
  .string()
  .trim()
  .min(1)
  .max(400)
  .refine(
    (v) => v.startsWith("https://") || v.startsWith("http://") || v.startsWith("/"),
    "URL must start with https://, http://, or /"
  );

const channelSchema = z.object({
  id: z.enum(["basava-career-edu", "basava-tech"]),
  name: z.string().trim().min(2).max(60),
  handle: z.string().trim().min(2).max(50),
  href: safeUrlSchema,
  channelId: z.string().trim().min(4).max(60),
  subscribers: z.string().trim().min(1).max(30),
  badge: z.string().trim().min(1).max(30),
  description: z.string().trim().min(5).max(320),
  avatar: safeUrlSchema,
  topics: z.array(z.string().trim().min(1).max(32)).max(8),
  accentColor: hexSchema,
});

const statSchema = z.object({
  value: z.number().finite().min(0).max(1_000_000),
  suffix: z.string().trim().max(8),
  decimals: z.number().int().min(0).max(3).optional(),
  label: z.string().trim().min(2).max(48),
  detail: z.string().trim().min(2).max(90),
  iconKey: z.enum(["graduation", "trending", "award", "code"]),
  color: hexSchema,
});

const educationSchema = z.object({
  id: z.string().trim().min(1).max(60),
  period: z.string().trim().min(2).max(40),
  degree: z.string().trim().min(2).max(100),
  institution: z.string().trim().min(2).max(140),
  score: z.string().trim().min(1).max(40),
  highlight: z.string().trim().min(4).max(320),
  kind: z.enum(["education", "internship", "creator"]),
  color: hexSchema,
});

const certSchema = z.object({
  id: z.string().trim().min(1).max(60),
  title: z.string().trim().min(2).max(140),
  issuer: z.string().trim().min(2).max(120),
  date: z.string().trim().min(2).max(40),
  category: z.enum(["ai-data", "dev-ui", "workshops"]),
  featured: z.boolean().optional(),
  credentialId: z.string().trim().max(60).optional(),
  color: hexSchema,
});

const achievementSchema = z.object({
  title: z.string().trim().min(2).max(90),
  subtitle: z.string().trim().min(2).max(70),
  detail: z.string().trim().min(4).max(280),
  color: hexSchema,
});

const projectSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(60)
    .regex(/^[a-z0-9-]+$/, "Slug must use lowercase letters, numbers, and hyphens."),
  index: z.string().trim().min(1).max(8),
  title: z.string().trim().min(2).max(90),
  subtitle: z.string().trim().min(2).max(140),
  year: z.string().trim().min(2).max(20),
  role: z.string().trim().min(2).max(60),
  category: z.enum(["Data & AI", "Front-End", "Python & ML"]),
  badge: z.string().trim().min(1).max(40),
  accentColor: hexSchema,
  stack: z.array(z.string().trim().min(1).max(32)).min(1).max(10),
  metrics: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(40),
        value: z.string().trim().min(1).max(60),
      })
    )
    .min(1)
    .max(6),
  summary: z.string().trim().min(10).max(420),
  problem: z.string().trim().min(10).max(420),
  architecture: z.array(z.string().trim().min(4).max(240)).min(1).max(8),
  outcome: z.string().trim().min(5).max(320),
  codeExcerpt: z.object({
    filename: z.string().trim().min(1).max(60),
    language: z.string().trim().min(1).max(24),
    code: z.string().trim().min(1).max(4000),
  }),
  interactiveModule: z.enum(["data-analytics", "ui-showcase", "ml-regression"]),
});

const payloadSchema = z.object({
  channels: z.array(channelSchema).min(1).max(4).optional(),
  stats: z.array(statSchema).min(1).max(8).optional(),
  education: z.array(educationSchema).min(1).max(15).optional(),
  certifications: z.array(certSchema).min(1).max(60).optional(),
  achievements: z.array(achievementSchema).min(1).max(12).optional(),
  projects: z.array(projectSchema).min(1).max(12).optional(),
});

export async function PUT(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const parsed = payloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message || "Invalid content payload.",
      },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const state = await getPortfolioState();
    const next = {
      ...state,
      ...(parsed.data.channels
        ? {
            channels: parsed.data.channels.map((ch) => ({
              ...ch,
              accentTint: hexToTint(ch.accentColor),
            })),
          }
        : {}),
      ...(parsed.data.stats
        ? {
            stats: parsed.data.stats.map((s) => ({
              ...s,
              bgTint: hexToTint(s.color),
            })),
          }
        : {}),
      ...(parsed.data.education
        ? {
            education: parsed.data.education.map((e) => ({
              ...e,
              bgTint: hexToTint(e.color),
            })),
          }
        : {}),
      ...(parsed.data.certifications
        ? {
            certifications: parsed.data.certifications.map((c) => ({
              ...c,
              credentialId: c.credentialId || undefined,
              bgTint: hexToTint(c.color),
            })),
          }
        : {}),
      ...(parsed.data.achievements
        ? {
            achievements: parsed.data.achievements.map((a) => ({
              ...a,
              bgTint: hexToTint(a.color),
            })),
          }
        : {}),
      ...(parsed.data.projects
        ? {
            projects: parsed.data.projects.map((p) => ({
              ...p,
              accentTint: hexToTint(p.accentColor),
            })),
          }
        : {}),
    };

    await savePortfolioState(next);

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/work");
    revalidatePath("/creator");
    revalidatePath("/credentials");
    revalidatePath("/resume");
    for (const p of next.projects) {
      revalidatePath(`/work/${p.slug}`);
    }

    return NextResponse.json(
      {
        ok: true,
        channels: next.channels,
        stats: next.stats,
        education: next.education,
        certifications: next.certifications,
        achievements: next.achievements,
        projects: next.projects,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[admin/content] save failed:", err);
    return NextResponse.json(
      { ok: false, error: "Database save failed. Check KV connection." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
