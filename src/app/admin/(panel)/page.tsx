import { Dashboard } from "@/components/admin/dashboard/dashboard";
import { getDashboard } from "@/server/dashboard-queries";

export default async function OverviewPage() {
  return <Dashboard data={await getDashboard()} />;
}
