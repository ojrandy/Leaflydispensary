import type { OrderStatus } from "@/lib/admin";
import { db } from "@/lib/db";
import { LOW_STOCK } from "@/server/dashboard-queries";
import { requireAdmin } from "@/server/session";

export const PAGE_SIZE = 20;

export async function getOrders({ status, q, page }: { status?: OrderStatus; q: string; page: number }) {
  await requireAdmin();
  const contains = { contains: q, mode: "insensitive" as const };
  const where = {
    ...(status && { status }),
    ...(q && { OR: [{ number: contains }, { customerName: contains }, { email: contains }, { phone: contains }, { items: { some: { name: contains } } }] }),
  };
  const [orders, total] = await Promise.all([
    db.order.findMany({ where, orderBy: { createdAt: "desc" }, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
    db.order.count({ where }),
  ]);
  return { orders, total };
}

export async function getOrder(id: string) {
  await requireAdmin();
  return db.order.findUnique({ where: { id }, include: { items: true } });
}

export async function getPaymentMethods() {
  await requireAdmin();
  return db.paymentMethod.findMany({ orderBy: [{ enabled: "desc" }, { position: "asc" }] });
}

export async function getAdminProducts({ q, page, lowStock }: { q: string; page: number; lowStock: boolean }) {
  await requireAdmin();
  const contains = { contains: q, mode: "insensitive" as const };
  const where = {
    ...(q && { OR: [{ name: contains }, { sku: contains }, { brand: contains }, { category: { name: contains } }] }),
    ...(lowStock && { active: true, stock: { lte: LOW_STOCK } }),
  };
  const [products, total] = await Promise.all([
    db.product.findMany({
      where,
      orderBy: lowStock ? [{ stock: "asc" }, { name: "asc" }] : { name: "asc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      include: { category: true, images: { orderBy: { position: "asc" }, take: 1 } },
    }),
    db.product.count({ where }),
  ]);
  return { products, total };
}

export async function getAdminProduct(id: string) {
  await requireAdmin();
  return db.product.findUnique({
    where: { id },
    include: { images: { orderBy: { position: "asc" } }, variants: { orderBy: { position: "asc" } } },
  });
}

export async function getAdminCategories() {
  await requireAdmin();
  return db.category.findMany({
    orderBy: { position: "asc" },
    include: { _count: { select: { products: true } } },
  });
}
