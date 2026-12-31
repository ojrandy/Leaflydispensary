import type { Metadata } from "next";
import Link from "next/link";
import { OrderList } from "@/components/admin/order-list";
import { PageHeader } from "@/components/admin/page-header";
import { Pager } from "@/components/admin/pager";
import { SearchForm } from "@/components/admin/search-form";
import { isStatus, statusLabels } from "@/lib/admin";
import { getOrders, PAGE_SIZE } from "@/server/admin-queries";

export const metadata: Metadata = { title: "Orders" };

type Params = { status?: string | string[]; q?: string | string[]; page?: string | string[] };

export default async function OrdersPage({ searchParams }: { searchParams: Promise<Params> }) {
  const params = await searchParams;
  const status = isStatus(params.status) ? params.status : undefined;
  const q = typeof params.q === "string" ? params.q.trim().slice(0, 80) : "";
  const page = Math.min(Math.max(1, Number(params.page) || 1), 10_000);
  const { orders, total } = await getOrders({ status, q, page: Math.floor(page) });
  const filters = [["", "All"], ...Object.entries(statusLabels)];
  const href = (next: { status?: string; page?: number }) => {
    const query = new URLSearchParams();
    if (next.status) query.set("status", next.status);
    if (q) query.set("q", q);
    if (next.page && next.page > 1) query.set("page", String(next.page));
    return query.size ? `/admin/orders?${query}` : "/admin/orders";
  };

  return (
    <div className="space-y-4">
      <PageHeader title="Orders" description={`${total} ${total === 1 ? "order" : "orders"}`}>
        <SearchForm action="/admin/orders" q={q} label="Number, customer, contact or product" hidden={status ? { status } : undefined} />
      </PageHeader>
      <nav aria-label="Filter by status" className="flex flex-wrap gap-2 text-sm">
        {filters.map(([value, label]) => (
          <Link
            key={label}
            href={href({ status: value })}
            aria-current={(status ?? "") === value ? "page" : undefined}
            className="rounded-full border bg-card px-3 py-1.5 font-medium transition-colors hover:border-primary aria-[current=page]:border-primary aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground"
          >
            {label}
          </Link>
        ))}
      </nav>
      <OrderList orders={orders} />
      <Pager page={Math.floor(page)} pages={Math.ceil(total / PAGE_SIZE)} href={(p) => href({ status, page: p })} />
    </div>
  );
}
