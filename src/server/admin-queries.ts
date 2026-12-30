import type { OrderStatus } from "@/lib/admin";
import { db } from "@/lib/db";
import { requireAdmin } from "@/server/session";

export const LOW_STOCK = 5;

export async function getOverview() {
  await requireAdmin();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [newOrders, todayOrders, sales, lowStock, recent] = await Promise.all([
    db.order.count({ where: { status: "NEW" } }),
    db.order.count({ where: { createdAt: { gte: today } } }),
    db.order.aggregate({
      where: { createdAt: { gte: today }, status: { not: "CANCELLED" } },
      _sum: { total: true },
    }),
    db.product.findMany({
      where: { active: true, stock: { lte: LOW_STOCK } },
      orderBy: { stock: "asc" },
      take: 10,
      select: { id: true, name: true, stock: true },
    }),
    db.order.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
  ]);

  return { newOrders, todayOrders, todaySales: sales._sum.total ?? 0, lowStock, recent };
}

export async function getOrders(status?: OrderStatus) {
  await requireAdmin();
  return db.order.findMany({
    where: status ? { status } : {},
    orderBy: { createdAt: "desc" },
    take: 200,
  });
}

export async function getOrder(id: string) {
  await requireAdmin();
  return db.order.findUnique({ where: { id }, include: { items: true } });
}

export async function getAdminProducts() {
  await requireAdmin();
  return db.product.findMany({ orderBy: { name: "asc" }, include: { category: true } });
}

export async function getAdminProduct(id: string) {
  await requireAdmin();
  return db.product.findUnique({
    where: { id },
    include: { images: { orderBy: { position: "asc" } } },
  });
}

export async function getAdminCategories() {
  await requireAdmin();
  return db.category.findMany({
    orderBy: { position: "asc" },
    include: { _count: { select: { products: true } } },
  });
}
