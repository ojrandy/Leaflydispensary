import Link from "next/link";
import { tableHeadClass } from "@/components/admin/styles";
import { orderLabel, type OrderStatus } from "@/lib/admin";
import { formatMoney } from "@/lib/money";
import { store } from "@/config/store";

type Row = {
  id: string;
  number: string;
  status: OrderStatus;
  fulfilment: "DELIVERY" | "PICKUP";
  paymentName: string | null;
  proofPath: string | null;
  customerName: string;
  total: number;
  createdAt: Date;
  emailError: string | null;
};

const tone: Record<OrderStatus, string> = {
  NEW: "bg-accent/25 text-[#7A560C]",
  CONFIRMED: "bg-[#E4EEFA] text-[#23558F]",
  READY: "bg-[#EEE8FA] text-[#553A93]",
  COMPLETED: "bg-primary/10 text-primary",
  CANCELLED: "bg-muted text-muted-foreground",
};

export function OrderList({ orders }: { orders: Row[] }) {
  if (orders.length === 0) return <p className="rounded-2xl border bg-card p-8 text-center text-muted-foreground">No orders found.</p>;

  return (
    <div className="overflow-x-auto rounded-2xl border bg-card shadow-card">
      <table className="w-full text-sm">
        <thead className={tableHeadClass}>
          <tr>
            <th>Order</th>
            <th className="hidden sm:table-cell">Status</th>
            <th className="hidden md:table-cell">Placed</th>
            <th className="!text-right">Total</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => {
            const status = <span className={`rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap ${tone[order.status]}`}>{orderLabel(order)}</span>;
            return (
              <tr key={order.id} className="border-t transition-colors hover:bg-muted/50">
                <td className="px-4 py-3">
                  <Link href={`/admin/orders/${order.id}`} className="font-semibold hover:text-primary">{order.customerName}</Link>
                  <span className="block text-xs text-muted-foreground">{order.number}</span>
                  <span className="mt-1 block sm:hidden">{status}</span>
                  {order.emailError && <span className="block text-xs text-destructive">Email failed</span>}
                </td>
                <td className="hidden px-4 sm:table-cell">{status}</td>
                <td className="hidden px-4 text-muted-foreground md:table-cell">
                  {order.createdAt.toLocaleString("en-US", { timeZone: store.timeZone, dateStyle: "medium", timeStyle: "short" })}
                </td>
                <td className="px-4 text-right font-semibold tabular-nums">{formatMoney(order.total)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
