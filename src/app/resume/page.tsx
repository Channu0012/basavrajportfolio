import type { Metadata } from "next";
import { getPortfolioState } from "@/lib/store";
import { ResumeSheet } from "@/components/resume/ResumeSheet";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Resume / CV",
  description: "Printable web CV and downloadable PDF resume for Basavaraj Anil Chougale.",
};

export default async function ResumePage() {
  const state = await getPortfolioState();
  return (
    <ResumeSheet
      profile={state.profile}
      socials={state.socials}
      skills={state.skills}
      education={state.education}
      projects={state.projects}
      certifications={state.certifications}
      achievements={state.achievements}
    />
  );
}
