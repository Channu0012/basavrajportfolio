import { getCreatorVideos } from "@/lib/youtube";
import { HeroSection } from "@/components/sections/HeroSection";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { ChaptersSection } from "@/components/sections/ChaptersSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { CreatorStudioSection } from "@/components/sections/CreatorStudioSection";
import { CredentialsSection } from "@/components/sections/CredentialsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const revalidate = 3600;

export default async function HomePage() {
  const creatorFeed = await getCreatorVideos();

  return (
    <>
      <HeroSection />
      <ManifestoSection />
      <ChaptersSection />
      <CapabilitiesSection />
      <WorkSection />
      <CreatorStudioSection feed={creatorFeed} />
      <CredentialsSection />
      <ContactSection />
    </>
  );
}
