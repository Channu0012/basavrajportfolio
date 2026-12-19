"use client";

import dynamic from "next/dynamic";

const HeroArtifactCanvas = dynamic(
  () =>
    import("./HeroArtifactCanvas").then((mod) => ({
      default: mod.HeroArtifactCanvas,
    })),
  { ssr: false }
);

export function HeroArtifactStage() {
  return <HeroArtifactCanvas />;
}
