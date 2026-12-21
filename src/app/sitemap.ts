import type { MetadataRoute } from "next";
import { getPortfolioState } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://basu-dev.vercel.app"
  ).replace(/\/$/, "");
  const state = await getPortfolioState();
  const lastModified = new Date(state.updatedAt || Date.now());

  const staticRoutes = [
    "",
    "/about",
    "/work",
    "/creator",
    "/credentials",
    "/contact",
    "/resume",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const projectRoutes = state.projects.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
