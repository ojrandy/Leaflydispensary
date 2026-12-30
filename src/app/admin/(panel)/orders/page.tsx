import type { Metadata } from "next";
import Link from "next/link";
import { OrderList } from "@/components/admin/order-list";
import { isStatus, statusLabels } from "@/lib/admin";
import { getOrders } from "@/server/admin-queries";

export const metadata: Metadata = { title: "Orders" };

export default async function OrdersPage({ searchParams }: { searchParams: Promise<{ status?: string | string[] }> }) {
  const { status } = await searchParams;
  const active = isStatus(status) ? status : undefined;
  const orders = await getOrders(active);
  const filters = [["", "All"], ...Object.entries(statusLabels)];

  return (
    <div className="space-y-4">
      <h1 className="font-heading text-2xl">Orders</h1>
      <nav aria-label="Filter by status" className="flex flex-wrap gap-2 text-sm">
        {filters.map(([value, label]) => (
          <Link
            key={label}
            href={value ? `/admin/orders?status=${value}` : "/admin/orders"}
            aria-current={(active ?? "") === value ? "page" : undefined}
            className="rounded-full border bg-card px-3 py-1 aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground"
          >
            {label}
          </Link>
        ))}
      </nav>
      <OrderList orders={orders} />
    </div>
  );
}
