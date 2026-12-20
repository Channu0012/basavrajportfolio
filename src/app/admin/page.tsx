import type { Metadata } from "next";
import { isAdminAuthenticated } from "@/lib/auth";
import { getPortfolioState, getStorageBackend } from "@/lib/store";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return <AdminLogin />;
  }

  const state = await getPortfolioState();
  const backend = getStorageBackend();
  return <AdminDashboard initialState={state} backend={backend} />;
}
