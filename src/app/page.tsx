import { getPortfolioState } from "@/lib/store";
import { HomeExperience } from "@/components/home/HomeExperience";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const state = await getPortfolioState();
  return <HomeExperience state={state} />;
}
