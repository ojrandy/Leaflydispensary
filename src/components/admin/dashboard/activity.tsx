"use client";

import { ArrowDown, ArrowUp, Download, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { store } from "@/config/store";
import { toCsv } from "@/lib/csv";
import { stageLabels, stageOf, type OrderRow, type SignupRow } from "@/lib/dashboard";
import { formatMoney } from "@/lib/money";
import { Panel, Segmented } from "./panel";

type Kind = "all" | "orders" | "signups";
type Record_ = { key: string; href: string; who: string; detail: string; type: "Order" | "Signup"; status: string; amount: number | null; at: number };

const PAGE = 8;
const date = (at: number) => new Date(at).toLocaleDateString("en-US", { timeZone: store.timeZone, month: "short", day: "numeric" });

export function Activity({ orders, signups }: { orders: OrderRow[]; signups: SignupRow[] }) {
  const [kind, setKind] = useState<Kind>("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<{ by: "at" | "amount"; down: boolean }>({ by: "at", down: true });
  const [page, setPage] = useState(0);

  const all: Record_[] = [
    ...(kind === "signups" ? [] : orders.map((o): Record_ => ({
      key: o.id,
      href: `/admin/orders/${o.id}`,
      who: o.customer,
      detail: `${o.number} · ${o.items.map((i) => i.name).join(", ")}`,
      type: "Order",
      status: stageLabels[stageOf(o)],
      amount: o.total,
      at: o.at,
    }))),
    ...(kind === "orders" ? [] : signups.map((s): Record_ => ({
      key: s.id,
      href: "/admin/waitlist",
      who: s.name || s.email,
      detail: s.email,
      type: "Signup",
      status: "Waiting list",
      amount: null,
      at: s.at,
    }))),
  ];
  const term = search.trim().toLowerCase();
  const rows = all
    .filter((r) => !term || `${r.who} ${r.detail} ${r.status}`.toLowerCase().includes(term))
    .sort((a, b) => ((a[sort.by] ?? -1) - (b[sort.by] ?? -1)) * (sort.down ? -1 : 1));
  const pages = Math.max(1, Math.ceil(rows.length / PAGE));
  const current = Math.min(page, pages - 1);

  function download() {
    const csv = toCsv([
      ["Customer", "Details", "Type", "Status", "Amount", "Date"],
      ...rows.map((r) => [r.who, r.detail, r.type, r.status, r.amount === null ? "" : (r.amount / 100).toFixed(2), new Date(r.at).toISOString()]),
    ]);
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    Object.assign(document.createElement("a"), { href: url, download: "activity.csv" }).click();
    URL.revokeObjectURL(url);
  }

  const header = (by: "at" | "amount", label: string) => (
    <th aria-sort={sort.by === by ? (sort.down ? "descending" : "ascending") : "none"} className="px-3 py-2.5 text-right font-medium">
      <button type="button" onClick={() => setSort({ by, down: sort.by === by ? !sort.down : true })} className="inline-flex items-center gap-1 uppercase">
        {label}
        {sort.by === by && (sort.down ? <ArrowDown className="size-3" /> : <ArrowUp className="size-3" />)}
      </button>
    </th>
  );

  return (
    <Panel
      title="Activity"
      subtitle={`${rows.length} records match the period and filters`}
      delay={480}
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <Segmented
            label="Type of record"
            value={kind}
            onChange={(v) => {
              setKind(v);
              setPage(0);
            }}
            options={[{ value: "all", label: "All" }, { value: "orders", label: "Orders" }, { value: "signups", label: "Signups" }]}
          />
          <label className="relative">
            <span className="sr-only">Search activity</span>
            <Search aria-hidden className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
              placeholder="Search"
              className="h-9 w-40 rounded-lg border border-input pr-2 pl-8 text-sm outline-none focus:border-primary"
            />
          </label>
          <button type="button" onClick={download} disabled={!rows.length} className="flex h-9 items-center gap-1.5 rounded-lg border px-3 text-sm font-medium hover:bg-muted disabled:opacity-50">
            <Download aria-hidden className="size-4" /> CSV
          </button>
        </div>
      }
    >
      <div className="-mx-4 overflow-x-auto sm:-mx-5">
        <table className="w-full table-fixed text-sm">
          <thead className="border-y bg-muted/60 text-xs tracking-wide text-muted-foreground uppercase">
            <tr>
              <th className="w-1/2 px-4 py-2.5 text-left font-medium sm:w-[46%] sm:px-5">Customer</th>
              <th className="hidden px-3 py-2.5 text-left font-medium sm:table-cell">Type</th>
              <th className="hidden px-3 py-2.5 text-left font-medium md:table-cell">Status</th>
              {header("amount", "Amount")}
              {header("at", "Date")}
            </tr>
          </thead>
          <tbody>
            {rows.slice(current * PAGE, (current + 1) * PAGE).map((r) => (
              <tr key={r.key} className="border-b transition-colors hover:bg-muted/50">
                <td className="px-4 py-2.5 sm:px-5">
                  <Link href={r.href} className="block truncate font-semibold hover:text-primary">{r.who}</Link>
                  <span className="block truncate text-xs text-muted-foreground">{r.detail}</span>
                </td>
                <td className="hidden px-3 sm:table-cell">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${r.type === "Order" ? "bg-primary/10 text-primary" : "bg-accent/20 text-[#7A560C]"}`}>{r.type}</span>
                </td>
                <td className="hidden truncate px-3 md:table-cell">{r.status}</td>
                <td className="px-3 text-right tabular-nums">{r.amount === null ? "–" : formatMoney(r.amount)}</td>
                <td className="px-3 text-right text-muted-foreground">{date(r.at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.length === 0 && <p className="py-8 text-center text-sm text-muted-foreground">Nothing to show for this period.</p>}
      {pages > 1 && (
        <div className="mt-3 flex items-center justify-end gap-3 text-sm">
          <span className="text-muted-foreground">Page {current + 1} of {pages}</span>
          <button type="button" disabled={current === 0} onClick={() => setPage(current - 1)} className="rounded-lg border px-3 py-1.5 disabled:opacity-40">Previous</button>
          <button type="button" disabled={current >= pages - 1} onClick={() => setPage(current + 1)} className="rounded-lg border px-3 py-1.5 disabled:opacity-40">Next</button>
        </div>
      )}
    </Panel>
  );
}
