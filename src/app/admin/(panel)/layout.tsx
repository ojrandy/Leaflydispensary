import { AdminShell } from "@/components/admin/shell";
import { store } from "@/config/store";
import { getShellData } from "@/server/dashboard-queries";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const { email, newOrders } = await getShellData();

  return (
    <AdminShell storeName={store.name} email={email} newOrders={newOrders}>
      {children}
    </AdminShell>
  );
}
