"use client";

import { ChartColumn, Table2 } from "lucide-react";
import { useState } from "react";

export type TableData = { head: string[]; rows: (string | number)[][] };

/** A card with a title, and a table of the same numbers behind the chart. */
export function Panel({
  title,
  subtitle,
  actions,
  table,
  delay = 0,
  className = "",
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  table?: TableData;
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const [asTable, setAsTable] = useState(false);
  return (
    <section
      aria-label={title}
      className={`flex min-w-0 animate-[rise_600ms_var(--ease-out-soft)_both] flex-col rounded-2xl border bg-card p-4 shadow-card transition-shadow hover:shadow-raised sm:p-5 ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <header className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="flex items-center gap-2 text-sm font-bold">
            <span aria-hidden className="h-4 w-1 -skew-x-12 rounded-sm bg-primary" />
            {title}
          </h2>
          {subtitle && <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2">
          {actions}
          {table && (
            <button
              type="button"
              aria-pressed={asTable}
              aria-label={`Show ${title} as a table`}
              title={asTable ? "Show chart" : "Show table"}
              onClick={() => setAsTable(!asTable)}
              className="rounded-md border p-1.5 text-muted-foreground hover:bg-muted"
            >
              {asTable ? <ChartColumn className="size-4" /> : <Table2 className="size-4" />}
            </button>
          )}
        </div>
      </header>
      {asTable && table ? (
        <div className="max-h-72 overflow-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-muted-foreground">
                {table.head.map((h) => <th key={h} className="border-b py-1.5 pr-3 font-medium">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, i) => (
                <tr key={i} className="border-b last:border-0">
                  {row.map((cell, j) => <td key={j} className="py-1.5 pr-3 tabular-nums">{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="min-w-0 flex-1">{children}</div>
      )}
    </section>
  );
}

export function Segmented<T extends string | number>({
  options,
  value,
  onChange,
  label,
  dark,
}: {
  options: { value: T; label: string }[];
  value: T | null;
  onChange: (value: T) => void;
  label: string;
  dark?: boolean;
}) {
  return (
    <div role="group" aria-label={label} className={`inline-flex max-w-full overflow-x-auto rounded-lg p-1 text-xs font-semibold ${dark ? "bg-white/10" : "bg-muted"}`}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={o.value === value}
          onClick={() => onChange(o.value)}
          className={`rounded-md px-3 py-1.5 whitespace-nowrap transition-all ${
            dark ? "text-white/70 aria-pressed:bg-white aria-pressed:text-night" : "text-muted-foreground aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-card"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
