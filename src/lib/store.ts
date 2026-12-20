import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import {
  CREATOR_VIDEOS_SEED,
  PROFILE,
  SKILL_CATEGORIES,
  SOCIAL_LINKS,
  type CreatorVideoItem,
  type SkillCategory,
  type SocialLink,
} from "@/data/portfolio";

export type ExtendedSocialKind =
  | "linkedin"
  | "youtube"
  | "instagram"
  | "github"
  | "twitter"
  | "globe"
  | "email"
  | "whatsapp";

export interface DynamicSocialItem {
  id: string;
  label: string;
  handle: string;
  href: string;
  kind: ExtendedSocialKind;
  color: string;
  bgTint: string;
}

export interface DynamicProfile {
  fullName: string;
  firstName: string;
  lastName: string;
  headline: string;
  bio: string;
  location: string;
  shortLocation: string;
  phone: string;
  email: string;
  availability: string;
  portrait: string;
  languages: string[];
}

export interface InboxMessage {
  id: string;
  name: string;
  email: string;
  intent: "engineering" | "creator" | "freelance" | "hello";
  message: string;
  createdAt: string;
  read: boolean;
}

export interface PortfolioState {
  profile: DynamicProfile;
  socials: DynamicSocialItem[];
  skills: SkillCategory[];
  videos: CreatorVideoItem[];
  messages: InboxMessage[];
  updatedAt: string;
}

export type StorageBackend = "upstash-kv" | "local-file" | "ephemeral-memory";

const KV_KEY = "basavaraj:portfolio:state:v1";
const LOCAL_FILE = path.join(process.cwd(), ".data", "portfolio-state.json");

function getKvConfig(): { url: string; token: string } | null {
  const url = (
    process.env.KV_REST_API_URL ||
    process.env.UPSTASH_REDIS_REST_URL ||
    ""
  ).trim();
  const token = (
    process.env.KV_REST_API_TOKEN ||
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    ""
  ).trim();
  if (!url || !token) return null;
  return { url: url.replace(/\/$/, ""), token };
}

export function getStorageBackend(): StorageBackend {
  if (getKvConfig()) return "upstash-kv";
  if (process.env.VERCEL === "1") return "ephemeral-memory";
  return "local-file";
}

function mapSocialSeed(s: SocialLink, idx: number): DynamicSocialItem {
  return {
    id: `soc-${idx}-${s.kind}`,
    label: s.label,
    handle: s.handle,
    href: s.href,
    kind: s.kind === "phone" ? "whatsapp" : s.kind,
    color: s.color,
    bgTint: s.bgTint,
  };
}

export function getDefaultState(): PortfolioState {
  return {
    profile: {
      fullName: PROFILE.fullName,
      firstName: PROFILE.firstName,
      lastName: PROFILE.lastName,
      headline: PROFILE.headline,
      bio: PROFILE.bio,
      location: PROFILE.location,
      shortLocation: PROFILE.shortLocation,
      phone: PROFILE.phone,
      email: PROFILE.email,
      availability: PROFILE.availability,
      portrait: PROFILE.portrait,
      languages: [...PROFILE.languages],
    },
    socials: SOCIAL_LINKS.map(mapSocialSeed),
    skills: SKILL_CATEGORIES.map((c) => ({ ...c, items: [...c.items] })),
    videos: CREATOR_VIDEOS_SEED.map((v) => ({ ...v })),
    messages: [],
    updatedAt: new Date().toISOString(),
  };
}

function getMemoryStore(): PortfolioState | null {
  const g = globalThis as typeof globalThis & { __bcPortfolioState?: PortfolioState };
  return g.__bcPortfolioState ?? null;
}

function setMemoryStore(state: PortfolioState) {
  const g = globalThis as typeof globalThis & { __bcPortfolioState?: PortfolioState };
  g.__bcPortfolioState = state;
}

export async function getPortfolioState(): Promise<PortfolioState> {
  const kv = getKvConfig();
  if (kv) {
    try {
      const res = await fetch(`${kv.url}/get/${encodeURIComponent(KV_KEY)}`, {
        headers: { Authorization: `Bearer ${kv.token}` },
        cache: "no-store",
      });
      if (res.ok) {
        const json = (await res.json()) as { result?: string | null };
        if (json.result) {
          const parsed = JSON.parse(json.result) as Partial<PortfolioState>;
          const defaults = getDefaultState();
          return {
            profile: { ...defaults.profile, ...(parsed.profile ?? {}) },
            socials: Array.isArray(parsed.socials) ? parsed.socials : defaults.socials,
            skills: Array.isArray(parsed.skills) ? parsed.skills : defaults.skills,
            videos: Array.isArray(parsed.videos) ? parsed.videos : defaults.videos,
            messages: Array.isArray(parsed.messages) ? parsed.messages : [],
            updatedAt: parsed.updatedAt || defaults.updatedAt,
          };
        }
      }
    } catch {
      // fall through cleanly to defaults/memory
    }
  }

  if (process.env.VERCEL === "1") {
    return getMemoryStore() ?? getDefaultState();
  }

  try {
    const raw = await fs.readFile(LOCAL_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<PortfolioState>;
    const defaults = getDefaultState();
    return {
      profile: { ...defaults.profile, ...(parsed.profile ?? {}) },
      socials: Array.isArray(parsed.socials) ? parsed.socials : defaults.socials,
      skills: Array.isArray(parsed.skills) ? parsed.skills : defaults.skills,
      videos: Array.isArray(parsed.videos) ? parsed.videos : defaults.videos,
      messages: Array.isArray(parsed.messages) ? parsed.messages : [],
      updatedAt: parsed.updatedAt || defaults.updatedAt,
    };
  } catch {
    return getMemoryStore() ?? getDefaultState();
  }
}

export async function savePortfolioState(next: PortfolioState): Promise<void> {
  const stamped: PortfolioState = {
    ...next,
    updatedAt: new Date().toISOString(),
  };

  setMemoryStore(stamped);

  const kv = getKvConfig();
  if (kv) {
    const res = await fetch(`${kv.url}/set/${encodeURIComponent(KV_KEY)}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${kv.token}`,
        "Content-Type": "text/plain",
      },
      body: JSON.stringify(stamped),
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error(`KV save failed (${res.status})`);
    }
    return;
  }

  if (process.env.VERCEL === "1") {
    return;
  }

  await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
  await fs.writeFile(LOCAL_FILE, JSON.stringify(stamped, null, 2), "utf8");
}

export async function appendInboxMessage(
  input: Omit<InboxMessage, "id" | "createdAt" | "read">
): Promise<InboxMessage> {
  const state = await getPortfolioState();
  const entry: InboxMessage = {
    ...input,
    id: `msg_${crypto.randomBytes(6).toString("hex")}`,
    createdAt: new Date().toISOString(),
    read: false,
  };
  await savePortfolioState({
    ...state,
    messages: [entry, ...state.messages].slice(0, 200),
  });
  return entry;
}

export function hexToTint(hex: string): string {
  const clean = hex.replace("#", "");
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return "rgba(37, 99, 235, 0.1)";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, 0.12)`;
}

export function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    if (url.hostname.includes("youtu.be")) {
      const id = url.pathname.replace(/^\//, "").slice(0, 11);
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
    }
    const v = url.searchParams.get("v");
    if (v && /^[A-Za-z0-9_-]{11}$/.test(v)) return v;
    const match = url.pathname.match(/\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})/);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}
