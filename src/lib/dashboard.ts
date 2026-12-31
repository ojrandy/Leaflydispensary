import type { OrderStatus } from "./admin";

/** Days are whole numbers (days since 1970) in the store's time zone. */
export type OrderRow = {
  id: string;
  number: string;
  status: OrderStatus;
  customer: string;
  email: string;
  total: number;
  at: number;
  day: number;
  hour: number;
  /** 0 is Monday. */
  weekday: number;
  paid: boolean; // chose an online payment method
  proof: boolean;
  firstOrder: boolean;
  items: { name: string; categoryId: string; quantity: number; amount: number }[];
};
export type SignupRow = { id: string; email: string; name: string | null; at: number; day: number; hour: number; weekday: number };
export type ProductRow = { categoryId: string; brand: string | null; price: number; stock: number; active: boolean; hasImage: boolean };
export type CategoryRef = { id: string; name: string };

export type Period = { start: number; end: number };
export type Filters = { category?: string; stage?: Stage; slot?: { weekday: number; block: number } };

export const stages = ["awaiting", "proof", "new", "accepted", "ready", "completed", "cancelled"] as const;
export type Stage = (typeof stages)[number];
export const stageLabels: Record<Stage, string> = {
  awaiting: "Awaiting payment",
  proof: "Proof to check",
  new: "New (pay on arrival)",
  accepted: "Accepted",
  ready: "Ready / on its way",
  completed: "Completed",
  cancelled: "Cancelled",
};

export function stageOf(o: Pick<OrderRow, "status" | "paid" | "proof">): Stage {
  if (o.status === "NEW") return o.paid ? (o.proof ? "proof" : "awaiting") : "new";
  if (o.status === "CONFIRMED") return "accepted";
  if (o.status === "READY") return "ready";
  return o.status === "COMPLETED" ? "completed" : "cancelled";
}

/** Money in hand: completed orders, and online payments whose proof was accepted. */
export function isCollected(o: Pick<OrderRow, "status" | "paid">) {
  return o.status === "COMPLETED" || (o.paid && (o.status === "CONFIRMED" || o.status === "READY"));
}

/** The day number, hour and weekday of an instant, as a clock in `timeZone` shows it. */
export function zoned(date: Date, timeZone: string) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      hourCycle: "h23",
    })
      .formatToParts(date)
      .map((p) => [p.type, Number(p.value)]),
  );
  const day = Date.UTC(parts.year, parts.month - 1, parts.day) / 86_400_000;
  // Day 0 (1 January 1970) was a Thursday.
  return { day, hour: parts.hour, weekday: (((day + 3) % 7) + 7) % 7 };
}

export function dayLabel(day: number, long = false) {
  return new Date(day * 86_400_000).toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    ...(long && { year: "numeric" }),
  });
}

export const lengthOf = (p: Period) => p.end - p.start + 1;
export const previous = (p: Period): Period => ({ start: p.start - lengthOf(p), end: p.start - 1 });
export const within = <T extends { day: number }>(rows: T[], p: Period) =>
  rows.filter((r) => r.day >= p.start && r.day <= p.end);

export const blockOf = (hour: number) => Math.floor(hour / 2);

export function applyFilters(orders: OrderRow[], f: Filters) {
  return orders.filter(
    (o) =>
      (!f.category || o.items.some((i) => i.categoryId === f.category)) &&
      (!f.stage || stageOf(o) === f.stage) &&
      (!f.slot || (o.weekday === f.slot.weekday && blockOf(o.hour) === f.slot.block)),
  );
}

export function totals(orders: OrderRow[]) {
  const live = orders.filter((o) => o.status !== "CANCELLED");
  const booked = live.reduce((sum, o) => sum + o.total, 0);
  return {
    booked,
    collected: live.filter(isCollected).reduce((sum, o) => sum + o.total, 0),
    orders: live.length,
    average: live.length ? Math.round(booked / live.length) : 0,
    completed: live.filter((o) => o.status === "COMPLETED").length,
    customers: new Set(live.map((o) => o.email.toLowerCase())).size,
    newCustomers: live.filter((o) => o.firstOrder).length,
  };
}

/** Percentage change, or null when there is nothing to compare with. */
export function change(now: number, before: number) {
  return before === 0 ? null : Math.round(((now - before) / before) * 100);
}

export type Metric = "booked" | "collected" | "orders" | "customers";

export function bucketCount(length: number) {
  if (length <= 45) return length;
  return length <= 120 ? Math.ceil(length / 7) : 12;
}

/** One value per bucket across the period, with the first day of each bucket. */
export function series(orders: OrderRow[], period: Period, metric: Metric, count = bucketCount(lengthOf(period))) {
  const length = lengthOf(period);
  const buckets = Array.from({ length: count }, () => [] as OrderRow[]);
  for (const o of within(orders, period)) buckets[Math.floor(((o.day - period.start) * count) / length)].push(o);
  return {
    days: buckets.map((_, i) => period.start + Math.ceil((i * length) / count)),
    values: buckets.map((rows) => totals(rows)[metric]),
  };
}

/** Item sales per category before discounts, largest first. Extra categories fold into "Other". */
export function byCategory(orders: OrderRow[], categories: CategoryRef[], max = 6) {
  const sums = new Map<string, number>();
  for (const o of orders) {
    if (o.status === "CANCELLED") continue;
    for (const i of o.items) sums.set(i.categoryId, (sums.get(i.categoryId) ?? 0) + i.amount);
  }
  const rows = [...sums]
    .map(([id, value]) => ({ id: id as string | null, name: categories.find((c) => c.id === id)?.name ?? "Other", value }))
    .sort((a, b) => b.value - a.value);
  if (rows.length <= max) return rows;
  const rest = rows.slice(max - 1).reduce((sum, r) => sum + r.value, 0);
  return [...rows.slice(0, max - 1), { id: null, name: "Other", value: rest }];
}

export function pipeline(orders: OrderRow[]) {
  return stages.map((stage) => {
    const rows = orders.filter((o) => stageOf(o) === stage);
    return { stage, count: rows.length, value: rows.reduce((sum, o) => sum + o.total, 0) };
  });
}

/** Orders and signups per weekday (rows) and two-hour block (columns). */
export function heatmap(rows: { weekday: number; hour: number }[]) {
  const grid = Array.from({ length: 7 }, () => Array<number>(12).fill(0));
  for (const r of rows) grid[r.weekday][blockOf(r.hour)]++;
  return grid;
}

export function topProducts(orders: OrderRow[], limit = 8) {
  const units = new Map<string, number>();
  for (const o of orders) {
    if (o.status === "CANCELLED") continue;
    for (const i of o.items) units.set(i.name, (units.get(i.name) ?? 0) + i.quantity);
  }
  return [...units]
    .map(([name, quantity]) => ({ name, quantity }))
    .sort((a, b) => b.quantity - a.quantity || a.name.localeCompare(b.name))
    .slice(0, limit);
}

/** Upper bounds in whole currency units; the last band is open. */
const bounds = [50, 100, 200, 300, 400, 500];

export function priceBands(products: ProductRow[], unit = 100) {
  const labels = [...bounds.map((b, i) => `$${i ? bounds[i - 1] : 0}–$${b}`), `$${bounds.at(-1)}+`];
  const counts = Array<number>(labels.length).fill(0);
  for (const p of products) {
    if (!p.active || p.price <= 0) continue;
    const index = bounds.findIndex((b) => p.price < b * unit);
    counts[index === -1 ? bounds.length : index]++;
  }
  return { labels, counts };
}
