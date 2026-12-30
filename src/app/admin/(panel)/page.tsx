import Link from "next/link";
import { OrderList } from "@/components/admin/order-list";
import { cardClass } from "@/components/admin/styles";
import { formatMoney } from "@/lib/money";
import { getOverview } from "@/server/admin-queries";

export default async function OverviewPage() {
  const { newOrders, todayOrders, todaySales, lowStock, recent } = await getOverview();
  const stats = [
    ["New orders", newOrders],
    ["Orders today", todayOrders],
    ["Sales today", formatMoney(todaySales)],
    ["Low stock", lowStock.length],
  ];

  return (
    <div className="space-y-8">
      <h1 className="font-heading text-2xl">Overview</h1>
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className={cardClass}>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="text-2xl font-semibold">{value}</dd>
          </div>
        ))}
      </dl>

      <section className="space-y-3">
        <h2 className="font-heading text-xl">Latest orders</h2>
        <OrderList orders={recent} />
      </section>

      {lowStock.length > 0 && (
        <section className="space-y-2">
          <h2 className="font-heading text-xl">Low stock</h2>
          <ul>
            {lowStock.map((p) => (
              <li key={p.id}>
                <Link href={`/admin/products/${p.id}`} className="underline">{p.name}</Link>: {p.stock} left
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
