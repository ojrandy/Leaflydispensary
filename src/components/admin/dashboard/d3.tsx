"use client";

import * as d3 from "d3";
import { useEffect, useRef, useState } from "react";
import { brand } from "./charts";
import type { Period } from "@/lib/dashboard";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Sparkline({ values }: { values: number[] }) {
  const x = d3.scaleLinear([0, Math.max(values.length - 1, 1)], [1, 199]);
  const y = d3.scaleLinear([0, Math.max(...values, 1)], [38, 4]);
  const line = d3.line<number>((_, i) => x(i), (v) => y(v)).curve(d3.curveMonotoneX);
  const area = d3.area<number>((_, i) => x(i), 40, (v) => y(v)).curve(d3.curveMonotoneX);
  return (
    <svg aria-hidden viewBox="0 0 200 40" preserveAspectRatio="none" className="h-10 w-full">
      <path d={area(values) ?? ""} fill={brand.greenFill} />
      <path d={line(values) ?? ""} fill="none" stroke={brand.green} strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** A year of daily values with a draggable window that sets the period. */
export function RangeBrush({
  values,
  firstDay,
  period,
  onChange,
}: {
  values: number[];
  firstDay: number;
  period: Period;
  onChange: (period: Period) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const layer = useRef<SVGGElement>(null);
  const [width, setWidth] = useState(0);
  const height = 56;
  const change = useRef(onChange);

  useEffect(() => {
    change.current = onChange;
  });

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);

  const x = d3.scaleLinear([firstDay, firstDay + values.length], [0, width]);
  const y = d3.scaleSqrt([0, Math.max(...values, 1)], [height - 2, 6]);
  const area = d3
    .area<number>((_, i) => x(firstDay + i + 0.5), height, (v) => y(v))
    .curve(d3.curveMonotoneX);

  useEffect(() => {
    if (!width) return;
    const scale = d3.scaleLinear([firstDay, firstDay + values.length], [0, width]);
    const brush = d3
      .brushX()
      .extent([[0, 0], [width, height]])
      .on("end", (event: d3.D3BrushEvent<unknown>) => {
        // Ignore the move made below to show the current period.
        if (!event.sourceEvent || !event.selection) return;
        const [a, b] = (event.selection as [number, number]).map((px) => Math.round(scale.invert(px)));
        change.current({ start: a, end: Math.max(a, b - 1) });
      });
    const group = d3.select(layer.current!);
    group.call(brush);
    group.call(brush.move, [scale(Math.max(period.start, firstDay)), scale(period.end + 1)]);
    group.select(".selection").attr("fill", brand.green).attr("fill-opacity", 0.14).attr("stroke", brand.green);
    group.selectAll(".handle").attr("fill", brand.green).attr("rx", 2);
    return () => {
      brush.on("end", null);
    };
  }, [width, firstDay, values.length, period.start, period.end]);

  return (
    <div ref={box}>
      <svg width={width} height={height} role="img" aria-label="Sales over the last 12 months. Drag to choose a period, or use the period buttons.">
        {width > 0 && <path d={area(values) ?? ""} fill={brand.greenFill} stroke={brand.green} strokeWidth="1.5" />}
        <g ref={layer} />
      </svg>
    </div>
  );
}

export function Gauge({ value, label }: { value: number | null; label: string }) {
  const arcRef = useRef<SVGPathElement>(null);
  const needle = useRef<SVGGElement>(null);
  const text = useRef<SVGTextElement>(null);
  const shown = useRef(0);
  const sweep = (Math.PI * 2) / 3;
  const arc = d3.arc<number>().innerRadius(74).outerRadius(90).startAngle(-sweep).endAngle((a) => a).cornerRadius(6);

  useEffect(() => {
    const target = value ?? 0;
    const interpolate = d3.interpolateNumber(shown.current, target);
    const draw = (v: number) => {
      shown.current = v;
      const angle = -sweep + (v / 100) * sweep * 2;
      d3.select(arcRef.current).attr("d", arc(angle));
      d3.select(needle.current).attr("transform", `rotate(${(angle * 180) / Math.PI})`);
      d3.select(text.current).text(value === null ? "–" : `${Math.round(v)}%`);
    };
    if (reduced()) return draw(target);
    const timer = d3.timer((elapsed) => {
      const t = Math.min(elapsed / 1100, 1);
      draw(interpolate(d3.easeCubicOut(t)));
      if (t === 1) timer.stop();
    });
    return () => timer.stop();
  });

  return (
    <svg viewBox="-100 -100 200 160" role="img" aria-label={`${label}: ${value === null ? "no data" : `${value}%`}`} className="mx-auto w-full max-w-60">
      <path d={arc(sweep) ?? ""} fill="#E8EEEA" />
      <path ref={arcRef} fill={brand.green} />
      {d3.range(11).map((i) => (
        <line key={i} y1={-66} y2={-59} stroke="#C3CEC8" strokeWidth="2" transform={`rotate(${-120 + i * 24})`} />
      ))}
      <g ref={needle}>
        <path d="M-3 0 L0 -62 L3 0 Z" fill="#0B1C13" />
      </g>
      <circle r="7" fill="#0B1C13" stroke="#C3CEC8" strokeWidth="3" />
      <text ref={text} y="46" textAnchor="middle" className="fill-foreground text-[32px] font-bold italic tabular-nums" />
    </svg>
  );
}

export type Tile = { id: string; name: string; value: number; note: string };

export function Treemap({ tiles, onSelect }: { tiles: Tile[]; onSelect: (tile: Tile) => void }) {
  const root = d3
    .hierarchy<{ children?: Tile[] } & Partial<Tile>>({ children: tiles })
    .sum((d) => d.value ?? 0)
    .sort((a, b) => (b.value ?? 0) - (a.value ?? 0));
  const leaves = d3.treemap<{ children?: Tile[] } & Partial<Tile>>().size([100, 100]).tile(d3.treemapSquarify.ratio(2.2))(root).leaves();
  // One hue, darker for more products. Text turns white on the darker half.
  const shade = d3.scaleSqrt([0, d3.max(tiles, (t) => t.value) ?? 1], [0.12, 1]);
  const color = d3.interpolateRgb("#E7F3EC", "#0B6E47");

  return (
    <div className="relative h-72 w-full">
      {leaves.map((leaf) => {
        const tile = leaf.data as Tile;
        const w = leaf.x1 - leaf.x0;
        const h = leaf.y1 - leaf.y0;
        return (
          <button
            key={tile.id}
            type="button"
            title={`${tile.name}: ${tile.value} products, ${tile.note}`}
            aria-label={`${tile.name}: ${tile.value} products, ${tile.note}`}
            onClick={() => onSelect(tile)}
            className="absolute overflow-hidden rounded-md border-2 border-card p-2 text-left transition-all duration-500 ease-out-soft hover:z-10 hover:brightness-110"
            style={{
              left: `${leaf.x0}%`,
              top: `${leaf.y0}%`,
              width: `${w}%`,
              height: `${h}%`,
              background: color(shade(tile.value)),
              color: shade(tile.value) > 0.55 ? "#fff" : "#0B1C13",
            }}
          >
            {w > 11 && h > 16 && (
              <span className="flex h-full flex-col justify-end leading-tight">
                <span className="truncate text-xs font-semibold">{tile.name}</span>
                <span className="text-lg font-bold italic">{tile.value}</span>
                {h > 28 && <span className="truncate text-[11px] opacity-85">{tile.note}</span>}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const hourName = (h: number) => `${h % 12 || 12}${h < 12 ? "a" : "p"}`;

export function Heatmap({
  grid,
  selected,
  onSelect,
}: {
  grid: number[][];
  selected?: { weekday: number; block: number };
  onSelect: (slot: { weekday: number; block: number }) => void;
}) {
  const max = d3.max(grid.flat()) ?? 0;
  const color = d3.scaleSequential(d3.interpolateRgb("#CDE8DA", "#075C39")).domain([0, Math.max(max, 1)]);

  return (
    <>
      <div className="grid grid-cols-[2.25rem_repeat(12,minmax(0,1fr))] gap-0.5 sm:gap-1">
        {grid.map((row, weekday) => (
          <div key={days[weekday]} className="contents">
            <span className="self-center text-[11px] text-muted-foreground">{days[weekday]}</span>
            {row.map((count, block) => {
              const name = `${days[weekday]} ${hourName(block * 2)} to ${hourName((block * 2 + 2) % 24)}: ${count}`;
              const active = selected?.weekday === weekday && selected.block === block;
              return (
                <button
                  key={block}
                  type="button"
                  title={name}
                  aria-label={name}
                  aria-pressed={active}
                  onClick={() => onSelect({ weekday, block })}
                  className="h-6 rounded-[4px] transition-transform hover:scale-125 aria-pressed:ring-2 aria-pressed:ring-accent"
                  style={{ background: count ? color(count) : "#EDF1EF" }}
                />
              );
            })}
          </div>
        ))}
        <span />
        {d3.range(12).map((b) => (
          <span key={b} className="text-center text-[10px] text-muted-foreground">{b % 2 === 0 ? hourName(b * 2) : ""}</span>
        ))}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        {max ? `Busiest slot: ${max}. Click a square to filter.` : "No activity in this period."}
      </p>
    </>
  );
}
