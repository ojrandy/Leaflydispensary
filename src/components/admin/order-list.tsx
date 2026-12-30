import Link from "next/link";
import { statusLabels, type OrderStatus } from "@/lib/admin";
import { formatMoney } from "@/lib/money";

type Row = {
  id: string;
  number: string;
  status: OrderStatus;
  customerName: string;
  total: number;
  createdAt: Date;
  emailError: string | null;
};

export function OrderList({ orders }: { orders: Row[] }) {
  if (orders.length === 0) return <p className="text-muted-foreground">No orders yet.</p>;

  return (
    <ul className="divide-y rounded-xl border bg-card">
      {orders.map((order) => (
        <li key={order.id}>
          <Link href={`/admin/orders/${order.id}`} className="flex flex-wrap justify-between gap-x-4 p-3 hover:bg-muted">
            <span className="font-medium">{order.number} · {order.customerName}</span>
            <span>{formatMoney(order.total)}</span>
            <span className="w-full text-sm text-muted-foreground">
              {statusLabels[order.status]} · {order.createdAt.toLocaleString("en-GB")}
              {order.emailError && <span className="text-destructive"> · Email failed</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
