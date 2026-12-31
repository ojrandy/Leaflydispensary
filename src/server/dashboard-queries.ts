import { store } from "@/config/store";
import { zoned, type CategoryRef, type OrderRow, type ProductRow, type SignupRow } from "@/lib/dashboard";
import { db } from "@/lib/db";
import { requireAdmin } from "@/server/session";

export const LOW_STOCK = 5;

/** Counts shown in the sidebar on every dashboard page. */
export async function getShellData() {
  const admin = await requireAdmin();
  const newOrders = await db.order.count({ where: { status: "NEW" } });
  return { email: admin.email, newOrders };
}

export async function getDashboard() {
  await requireAdmin();
  // Twelve months to show, and twelve before them to compare with.
  const since = new Date(Date.now() - 732 * 86_400_000);

  // ponytail: sends every order of two years to the browser so filtering is instant.
  // Aggregate in SQL if that ever passes roughly 20,000 orders.
  const [orders, firsts, signups, waitlistTotal, products, categories, open, emailFailed, lowStock] = await Promise.all([
    db.order.findMany({
      where: { createdAt: { gte: since } },
      orderBy: { createdAt: "desc" },
      include: { items: { include: { product: { select: { categoryId: true } } } } },
    }),
    db.order.groupBy({ by: ["email"], _min: { createdAt: true } }),
    db.waitlistEntry.findMany({ where: { createdAt: { gte: since } }, orderBy: { createdAt: "desc" } }),
    db.waitlistEntry.count(),
    db.product.findMany({
      select: { categoryId: true, brand: true, price: true, stock: true, active: true, _count: { select: { images: true } } },
    }),
    db.category.findMany({ orderBy: { position: "asc" }, select: { id: true, name: true } }),
    // Waiting orders of any age, oldest first.
    db.order.findMany({
      where: { status: "NEW" },
      orderBy: { createdAt: "asc" },
      select: { createdAt: true, paymentName: true, proofPath: true },
    }),
    db.order.count({ where: { emailError: { not: null } } }),
    db.product.count({ where: { active: true, stock: { lte: LOW_STOCK } } }),
  ]);

  const firstAt = new Map(firsts.map((f) => [f.email, f._min.createdAt?.getTime()]));
  const now = new Date();
  const clock = (date: Date) => ({ at: date.getTime(), ...zoned(date, store.timeZone) });

  return {
    today: zoned(now, store.timeZone).day,
    hour: zoned(now, store.timeZone).hour,
    orders: orders.map<OrderRow>((o) => ({
      id: o.id,
      number: o.number,
      status: o.status,
      customer: o.customerName,
      email: o.email,
      total: o.total,
      ...clock(o.createdAt),
      paid: o.paymentName !== null,
      proof: o.proofPath !== null,
      firstOrder: firstAt.get(o.email) === o.createdAt.getTime(),
      items: o.items.map((i) => ({
        name: i.variantLabel ? `${i.name} (${i.variantLabel})` : i.name,
        categoryId: i.product.categoryId,
        quantity: i.quantity,
        amount: i.unitPrice * i.quantity,
      })),
    })),
    signups: signups.map<SignupRow>((s) => ({ id: s.id, email: s.email, name: s.name, ...clock(s.createdAt) })),
    products: products.map<ProductRow>(({ _count, ...p }) => ({ ...p, hasImage: _count.images > 0 })),
    categories: categories as CategoryRef[],
    attention: {
      proofs: open.filter((o) => o.proofPath).length,
      awaiting: open.filter((o) => o.paymentName && !o.proofPath).length,
      toConfirm: open.filter((o) => !o.paymentName).length,
      oldestHours: open[0] ? Math.floor((now.getTime() - open[0].createdAt.getTime()) / 3_600_000) : null,
      emailFailed,
      lowStock,
    },
    waitlistTotal,
  };
}

export type DashboardData = Awaited<ReturnType<typeof getDashboard>>;
