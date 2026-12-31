"use client";

import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CircleDollarSign,
  RefreshCw,
  ShoppingBag,
  TriangleAlert,
  Users,
  Wallet,
  X,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { store } from "@/config/store";
import {
  applyFilters,
  byCategory,
  change,
  dayLabel,
  heatmap,
  lengthOf,
  pipeline,
  previous,
  priceBands,
  series,
  stageLabels,
  topProducts,
  totals,
  within,
  type Filters,
  type Metric,
  type Period,
} from "@/lib/dashboard";
import { formatMoney } from "@/lib/money";
import type { DashboardData } from "@/server/dashboard-queries";
import { Activity } from "./activity";
import { Bars, categorical, Donut, otherColor, TrendChart } from "./charts";
import { Gauge, Heatmap, RangeBrush, Sparkline, Treemap, type Tile } from "./d3";
import { Panel, Segmented } from "./panel";

const compactMoney = new Intl.NumberFormat(store.locale, { style: "currency", currency: store.currency, notation: "compact", maximumFractionDigits: 1 });
const compact = (cents: number) => compactMoney.format(cents / 100);
const count = (v: number) => Math.round(v).toLocaleString(store.locale);
const money = (v: number) => formatMoney(Math.round(v));

const metrics: Record<Metric, { label: string; short: string; icon: LucideIcon; money: boolean }> = {
  booked: { label: "Booked sales", short: "Booked", icon: CircleDollarSign, money: true },
  collected: { label: "Collected", short: "Collected", icon: Wallet, money: true },
  orders: { label: "Orders", short: "Orders", icon: ShoppingBag, money: false },
  customers: { label: "Customers", short: "Customers", icon: Users, money: false },
};
const metricKeys = Object.keys(metrics) as Metric[];
const ranges = [{ value: 7, label: "7D" }, { value: 30, label: "30D" }, { value: 90, label: "90D" }, { value: 365, label: "12M" }];

/** Counts from the old value to the new one. */
function CountUp({ value, format }: { value: number; format: (v: number) => string }) {
  const [shown, setShown] = useState(value);
  const from = useRef(0);

  useEffect(() => {
    const start = from.current;
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 900;
    let began: number | undefined;
    let frame = requestAnimationFrame(function step(now) {
      began ??= now;
      const t = duration ? Math.min((now - began) / duration, 1) : 1;
      from.current = start + (value - start) * (1 - (1 - t) ** 3);
      setShown(from.current);
      if (t < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <>
      <span aria-hidden>{format(shown)}</span>
      <span className="sr-only">{format(value)}</span>
    </>
  );
}

function Delta({ percent }: { percent: number | null }) {
  if (percent === null) return <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">No earlier data</span>;
  const up = percent >= 0;
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  return (
    <span className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-semibold ${up ? "bg-[#E3F4EA] text-[#0B6E47]" : "bg-[#FBE9E7] text-destructive"}`}>
      <Icon aria-hidden className="size-3" />
      {up ? "+" : ""}{percent}%
    </span>
  );
}

export function Dashboard({ data }: { data: DashboardData }) {
  const router = useRouter();
  const [refreshing, startRefresh] = useTransition();
  const [preset, setPreset] = useState<number | null>(30);
  const [custom, setCustom] = useState<Period | null>(null);
  const [metric, setMetric] = useState<Metric>("booked");
  const [filters, setFilters] = useState<Filters>({});
  const [group, setGroup] = useState<string | null>(null);

  const period = custom ?? { start: data.today - (preset ?? 30) + 1, end: data.today };
  const before = previous(period);
  const filtered = applyFilters(data.orders, filters);
  const orders = within(filtered, period);
  const now = totals(orders);
  const then = totals(within(filtered, before));

  const current = series(filtered, period, metric);
  const earlier = series(filtered, before, metric, current.values.length);
  const format = metrics[metric].money ? money : count;

  // Each breakdown ignores its own filter, so the other choices stay visible.
  const inPeriod = within(data.orders, period);
  const categories = byCategory(within(applyFilters(data.orders, { ...filters, category: undefined }), period), data.categories);
  const categoryTotal = categories.reduce((sum, c) => sum + c.value, 0);
  const colors = categories.map((c, i) => (c.id ? categorical[i] : otherColor));
  const stagesRows = pipeline(within(applyFilters(data.orders, { ...filters, stage: undefined }), period));
  const stageMax = Math.max(1, ...stagesRows.map((s) => s.count));
  const signups = within(data.signups, period);
  const grid = heatmap([...within(applyFilters(data.orders, { ...filters, slot: undefined }), period), ...signups]);
  const top = topProducts(orders);
  const handled = inPeriod.filter((o) => o.status !== "NEW").length;

  const live = data.products.filter((p) => p.active);
  const bands = priceBands(data.products);
  const openGroup = data.categories.find((c) => c.id === group);
  const tiles: Tile[] = [
    ...live
      .filter((p) => !openGroup || p.categoryId === openGroup.id)
      .reduce((map, p) => {
        const id = openGroup ? (p.brand ?? "") : p.categoryId;
        const name = openGroup ? (p.brand ?? "No brand") : (data.categories.find((c) => c.id === id)?.name ?? "Other");
        const row = map.get(id) ?? { id, name, value: 0, stock: 0 };
        row.value++;
        row.stock += p.price * p.stock;
        return map.set(id, row);
      }, new Map<string, { id: string; name: string; value: number; stock: number }>())
      .values(),
  ].map((t) => ({ id: t.id, name: t.name, value: t.value, note: `${compact(t.stock)} in stock` }));

  const { attention } = data;
  const needs = [
    { n: attention.proofs, text: "payment proofs to check", href: "/admin/orders?status=NEW" },
    { n: attention.toConfirm, text: "new orders to accept", href: "/admin/orders?status=NEW" },
    { n: attention.awaiting, text: "waiting for payment", href: "/admin/orders?status=NEW" },
    { n: attention.emailFailed, text: "orders whose email failed", href: "/admin/orders" },
    { n: attention.lowStock, text: "products low on stock", href: "/admin/products?stock=low" },
  ].filter((item) => item.n > 0);
  const waited = attention.oldestHours;

  const chips = [
    filters.category && { key: "category" as const, text: `Category: ${data.categories.find((c) => c.id === filters.category)?.name}` },
    filters.stage && { key: "stage" as const, text: `Stage: ${stageLabels[filters.stage]}` },
    filters.slot && { key: "slot" as const, text: "Time slot" },
  ].filter((c) => !!c);

  const firstDay = data.today - 364;
  const daily = series(data.orders, { start: firstDay, end: data.today }, "booked", 365).values;
  // A seven-day average keeps the shape of the year readable.
  const year = daily.map((_, i) => daily.slice(Math.max(0, i - 6), i + 1).reduce((a, b) => a + b, 0) / Math.min(7, i + 1));
  const greeting = data.hour < 12 ? "Good morning." : data.hour < 18 ? "Good afternoon." : "Good evening.";

  return (
    <div className="space-y-4">
      <section className="on-dark relative animate-[rise_600ms_var(--ease-out-soft)_both] overflow-hidden rounded-2xl bg-night p-5 text-white sm:p-7">
        <div aria-hidden className="absolute inset-y-0 right-[8%] flex gap-4 opacity-90 motion-safe:animate-[drift_12s_ease-in-out_infinite_alternate]">
          <span className="h-[160%] w-20 -translate-y-8 skew-x-[-24deg] bg-linear-to-b from-[#0B8A4F] to-[#0B6E47]" />
          <span className="h-[160%] w-7 -translate-y-8 skew-x-[-24deg] bg-accent/70" />
        </div>
        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-white/60 uppercase">{dayLabel(data.today)} · Overview</p>
            <h1 className="mt-1 font-heading text-3xl font-bold italic sm:text-4xl">{greeting}</h1>
            <p className="mt-1 text-sm text-white/75">
              {dayLabel(period.start)} – {dayLabel(period.end)} · {lengthOf(period)} days, compared with the {lengthOf(period)} before
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 rounded-xl bg-night/70 p-1.5 backdrop-blur">
            <Segmented
              dark
              label="Period"
              options={ranges}
              value={custom ? null : preset}
              onChange={(v) => {
                setPreset(v);
                setCustom(null);
              }}
            />
            <button
              type="button"
              onClick={() => startRefresh(() => router.refresh())}
              className="flex items-center gap-2 rounded-lg bg-[#0B8A4F] px-3.5 py-2 text-sm font-semibold transition-colors hover:bg-[#0B6E47]"
            >
              <RefreshCw aria-hidden className={`size-4 ${refreshing ? "animate-spin" : ""}`} /> Refresh
            </button>
          </div>
        </div>
      </section>

      <section aria-label="Needs you" className="flex animate-[rise_600ms_var(--ease-out-soft)_both] flex-wrap items-center gap-2 rounded-2xl border bg-card px-4 py-3 shadow-card" style={{ animationDelay: "60ms" }}>
        <p className="mr-1 flex items-center gap-2 text-sm font-bold">
          <TriangleAlert aria-hidden className="size-4 text-[#B77A0A]" /> Needs you
        </p>
        {needs.length === 0 && <p className="text-sm text-muted-foreground">All clear. Nothing is waiting.</p>}
        {needs.map((item) => (
          <Link key={item.text} href={item.href} className="group flex items-center gap-2 rounded-full border py-1 pr-3 pl-1 text-sm transition-colors hover:border-primary hover:bg-primary/5">
            <span className="grid h-6 min-w-6 place-items-center rounded-full bg-primary px-1.5 text-xs font-bold text-white">{item.n}</span>
            {item.text}
            <ArrowRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        ))}
        {waited !== null && (
          <p className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
            <span aria-hidden className={`size-2 rounded-full motion-safe:animate-[pulse-ring_1.6s_ease-out_infinite] ${waited >= 24 ? "bg-destructive" : "bg-[#0B8A4F]"}`} />
            Oldest new order: {waited < 1 ? "under 1 hour" : waited < 48 ? `${waited} h` : `${Math.floor(waited / 24)} days`}
          </p>
        )}
      </section>

      <section aria-label="Choose a period" className="animate-[rise_600ms_var(--ease-out-soft)_both] rounded-2xl border bg-card px-4 py-3 shadow-card" style={{ animationDelay: "120ms" }}>
        <RangeBrush
          values={year}
          firstDay={firstDay}
          period={period}
          onChange={(p) => {
            setCustom(p);
            setPreset(null);
          }}
        />
        <p className="mt-1 flex justify-between text-[11px] text-muted-foreground">
          <span>12 months ago</span>
          <span>Drag to choose a period</span>
          <span>Today</span>
        </p>
      </section>

      {chips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted-foreground">Filtered by</span>
          {chips.map((chip) => (
            <button key={chip.key} type="button" onClick={() => setFilters({ ...filters, [chip.key]: undefined })} className="flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-white">
              {chip.text} <X aria-label="remove" className="size-3.5" />
            </button>
          ))}
          <button type="button" onClick={() => setFilters({})} className="underline">Clear all</button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-4">
        {metricKeys.map((key, i) => {
          const { label, icon: Icon, money: isMoney } = metrics[key];
          const note = {
            booked: `${money(now.average)} average order`,
            collected: now.booked ? `${Math.round((now.collected / now.booked) * 100)}% of booked` : "Nothing booked yet",
            orders: `${now.completed} completed`,
            customers: `${now.newCustomers} ordering for the first time`,
          }[key];
          return (
            <button
              key={key}
              type="button"
              aria-pressed={metric === key}
              onClick={() => setMetric(key)}
              className="group min-w-0 animate-[rise_600ms_var(--ease-out-soft)_both] rounded-2xl border bg-card p-4 text-left shadow-card transition-all hover:-translate-y-1 hover:shadow-raised aria-pressed:border-primary aria-pressed:shadow-[inset_0_3px_0_var(--primary),var(--shadow-raised)]"
              style={{ animationDelay: `${160 + i * 60}ms` }}
            >
              <span className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{label}</span>
                <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary transition-colors group-aria-pressed:bg-primary group-aria-pressed:text-white">
                  <Icon aria-hidden className="size-[18px]" />
                </span>
              </span>
              <span className="mt-1 block text-3xl font-bold tracking-tight italic">
                <CountUp value={now[key]} format={isMoney ? money : count} />
              </span>
              <span className="mt-1 flex flex-wrap items-center gap-2">
                <Delta percent={change(now[key], then[key])} />
                <span className="text-xs text-muted-foreground">{note}</span>
              </span>
              <span className="mt-2 block">
                <Sparkline values={series(filtered, period, key).values} />
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Panel
          title={`${metrics[metric].label} over time`}
          subtitle={lengthOf(period) <= 45 ? "By day" : lengthOf(period) <= 120 ? "By week" : "By month"}
          delay={240}
          className="xl:col-span-2"
          actions={<Segmented label="Measure" value={metric} onChange={setMetric} options={metricKeys.map((k) => ({ value: k, label: metrics[k].short }))} />}
          table={{ head: ["From", "This period", "Period before"], rows: current.days.map((d, i) => [dayLabel(d), format(current.values[i]), format(earlier.values[i])]) }}
        >
          <div className="relative h-full min-h-72">
            <div className="absolute inset-0">
            <TrendChart
              label={`${metrics[metric].label} for this period and the one before`}
              labels={current.days.map((d) => dayLabel(d))}
              current={current.values}
              before={earlier.values}
              format={format}
              compact={metrics[metric].money ? compact : count}
            />
            </div>
          </div>
        </Panel>

        <Panel
          title="Sales by category"
          subtitle="Item sales before discounts. Click to filter."
          delay={300}
          table={{ head: ["Category", "Sales", "Share"], rows: categories.map((c) => [c.name, money(c.value), `${Math.round((c.value / categoryTotal) * 100)}%`]) }}
        >
          {categories.length === 0 ? (
            <p className="py-16 text-center text-sm text-muted-foreground">No sales in this period.</p>
          ) : (
            <>
              <div className="relative mx-auto h-48 w-48">
                <Donut
                  names={categories.map((c) => c.name)}
                  values={categories.map((c) => c.value)}
                  colors={colors}
                  format={money}
                  onSelect={(i) => categories[i].id && setFilters({ ...filters, category: categories[i].id })}
                />
                <p className="pointer-events-none absolute inset-0 grid place-content-center text-center">
                  <span className="text-2xl font-bold italic">{compact(categoryTotal)}</span>
                  <span className="text-xs text-muted-foreground">item sales</span>
                </p>
              </div>
              <ul className="mt-4 space-y-1">
                {categories.map((c, i) => (
                  <li key={c.name}>
                    <button
                      type="button"
                      disabled={!c.id}
                      aria-pressed={filters.category === c.id}
                      onClick={() => setFilters({ ...filters, category: filters.category === c.id ? undefined : c.id! })}
                      className="flex w-full items-center gap-2 rounded-md px-2 py-1 text-sm hover:bg-muted aria-pressed:bg-muted disabled:hover:bg-transparent"
                    >
                      <span aria-hidden className="size-2.5 rounded-full" style={{ background: colors[i] }} />
                      <span className="flex-1 truncate text-left">{c.name}</span>
                      <span className="tabular-nums">{money(c.value)}</span>
                      <span className="w-10 text-right text-muted-foreground tabular-nums">{Math.round((c.value / categoryTotal) * 100)}%</span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </Panel>

        <Panel title="Order pipeline" subtitle="Orders from this period, by stage. Click to filter." delay={320} className="xl:col-span-2">
          <ul className="space-y-1">
            {stagesRows.map(({ stage, count: n, value }) => (
              <li key={stage}>
                <button
                  type="button"
                  aria-pressed={filters.stage === stage}
                  onClick={() => setFilters({ ...filters, stage: filters.stage === stage ? undefined : stage })}
                  className="grid w-full grid-cols-[minmax(0,9rem)_1fr_2rem] items-center gap-3 rounded-md px-2 py-1.5 text-sm hover:bg-muted aria-pressed:bg-muted sm:grid-cols-[11rem_1fr_3rem_6rem]"
                >
                  <span className="truncate text-left">{stageLabels[stage]}</span>
                  <span className="h-3.5 overflow-hidden rounded bg-muted">
                    <span
                      className={`block h-full origin-left rounded transition-[width] duration-700 ease-out-soft ${stage === "cancelled" ? "bg-[#9AA8A0]" : "bg-[#0B8A4F]"}`}
                      style={{ width: `${(n / stageMax) * 100}%` }}
                    />
                  </span>
                  <span className="text-right font-semibold tabular-nums">{n}</span>
                  <span className="hidden text-right text-muted-foreground tabular-nums sm:block">{compact(value)}</span>
                </button>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Order follow-up" subtitle="Orders from this period moved past New" delay={360}>
          <Gauge value={inPeriod.length ? Math.round((handled / inPeriod.length) * 100) : null} label="Order follow-up" />
          <p className="text-center text-xs text-muted-foreground">
            {handled} of {inPeriod.length} followed up. <Link href="/admin/orders?status=NEW" className="font-semibold text-primary">Open new orders</Link>
          </p>
        </Panel>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Panel
          title="Busiest hours"
          subtitle="Orders and waiting-list signups, US Eastern time"
          delay={380}
          table={{ head: ["Day", "Total"], rows: grid.map((row, i) => [["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i], row.reduce((a, b) => a + b, 0)]) }}
        >
          <Heatmap
            grid={grid}
            selected={filters.slot}
            onSelect={(slot) => setFilters({ ...filters, slot: filters.slot?.weekday === slot.weekday && filters.slot.block === slot.block ? undefined : slot })}
          />
        </Panel>

        <Panel title="Most ordered" subtitle="Units on orders in this period" delay={400} table={{ head: ["Product", "Units"], rows: top.map((t) => [t.name, t.quantity]) }}>
          {top.length === 0 ? (
            <p className="py-16 text-center text-sm text-muted-foreground">No sales in this period.</p>
          ) : (
            <div className="h-64">
              <Bars label="Most ordered products" unit="units" labels={top.map((t) => t.name)} values={top.map((t) => t.quantity)} />
            </div>
          )}
        </Panel>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Panel
          title="Inventory map"
          subtitle={openGroup ? `${openGroup.name}, by brand. Click to see the products.` : "Live products by category. Click to drill in."}
          delay={420}
          className="xl:col-span-2"
          actions={openGroup && <button type="button" onClick={() => setGroup(null)} className="rounded-md border px-2.5 py-1 text-xs font-semibold hover:bg-muted">All categories</button>}
          table={{ head: [openGroup ? "Brand" : "Category", "Live products", "Stock value"], rows: tiles.map((t) => [t.name, t.value, t.note.replace(" in stock", "")]) }}
        >
          <Treemap
            tiles={tiles}
            onSelect={(t) => (openGroup ? router.push(`/admin/products?q=${encodeURIComponent(t.id || openGroup.name)}`) : setGroup(t.id))}
          />
        </Panel>

        <Panel title="Price spread" subtitle="Live products by price" delay={440} table={{ head: ["Price", "Products"], rows: bands.labels.map((l, i) => [l, bands.counts[i]]) }}>
          <div className="h-72">
            <Bars label="Number of live products in each price band" unit="products" labels={bands.labels} values={bands.counts} />
          </div>
        </Panel>
      </div>

      <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border bg-card shadow-card lg:grid-cols-4">
        {[
          ["Live products", count(live.length), `${data.products.length - live.length} hidden`],
          ["Low / out of stock", `${attention.lowStock} / ${live.filter((p) => p.stock === 0).length}`, `of ${count(live.length)} live`],
          ["Missing price or photo", count(live.filter((p) => p.price <= 0 || !p.hasImage).length), `${live.filter((p) => p.price <= 0).length} no price · ${live.filter((p) => !p.hasImage).length} no photo`],
          ["Waiting list", count(data.waitlistTotal), `${signups.length} in this period`],
        ].map(([label, value, note]) => (
          <div key={label} className="border-r border-b p-4">
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="text-2xl font-bold italic">{value}</dd>
            <dd className="text-xs text-muted-foreground">{note}</dd>
          </div>
        ))}
      </dl>

      <Activity orders={orders} signups={filters.category || filters.stage || filters.slot ? [] : signups} />
    </div>
  );
}
