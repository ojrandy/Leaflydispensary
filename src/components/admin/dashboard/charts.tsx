"use client";

import Chart, { type ChartConfiguration } from "chart.js/auto";
import { useEffect, useRef } from "react";

export const brand = { green: "#0B8A4F", greenFill: "rgb(11 138 79 / 0.14)", muted: "#9AA8A0", grid: "#E8EEEA", ink: "#5C6A62" };
/** Categorical order, checked for colour-blind separation. "Other" is always grey. */
export const categorical = ["#0B8A4F", "#7A55C7", "#B77A0A", "#2F6FD0", "#C2502A", "#0F9AA8"];
export const otherColor = "#9AA8A0";

/** Keeps one chart alive and updates it, so changes animate from the old values. */
function Canvas({ config, label }: { config: ChartConfiguration; label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const chart = useRef<Chart | null>(null);
  const latest = useRef(config);
  const key = JSON.stringify(config.data);

  useEffect(() => {
    latest.current = config;
  });

  useEffect(
    () => () => {
      chart.current?.destroy();
      chart.current = null;
    },
    [],
  );

  useEffect(() => {
    const next = latest.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const options = { ...next.options, maintainAspectRatio: false, ...(still && { animation: false as const }) };
    if (!chart.current) {
      Chart.defaults.font.family = getComputedStyle(document.body).fontFamily;
      Chart.defaults.color = brand.ink;
      chart.current = new Chart(canvas.current!, { ...next, options });
    } else {
      chart.current.data = next.data;
      chart.current.options = options;
      chart.current.update();
    }
  }, [key]);

  return <canvas ref={canvas} role="img" aria-label={label} />;
}

const tooltip = { backgroundColor: "#0B1C13", padding: 10, cornerRadius: 8, boxPadding: 4 };

export function TrendChart({
  labels,
  current,
  before,
  format,
  compact,
  label,
}: {
  labels: string[];
  current: number[];
  before: number[];
  format: (v: number) => string;
  compact: (v: number) => string;
  label: string;
}) {
  return (
    <Canvas
      label={label}
      config={{
        type: "line",
        data: {
          labels,
          datasets: [
            { label: "This period", data: current, borderColor: brand.green, backgroundColor: brand.greenFill, fill: true, borderWidth: 2.5, cubicInterpolationMode: "monotone", pointRadius: 0, pointHoverRadius: 5 },
            { label: "Period before", data: before, borderColor: brand.muted, borderDash: [5, 5], borderWidth: 1.5, cubicInterpolationMode: "monotone", pointRadius: 0, pointHoverRadius: 4 },
          ],
        },
        options: {
          interaction: { mode: "index", intersect: false },
          animation: { duration: 900, easing: "easeOutQuart" },
          scales: {
            x: { grid: { display: false }, ticks: { maxTicksLimit: 8, maxRotation: 0 } },
            y: { beginAtZero: true, grid: { color: brand.grid }, border: { display: false }, ticks: { maxTicksLimit: 5, precision: 0, callback: (v) => compact(Number(v)) } },
          },
          plugins: {
            legend: { align: "start", position: "bottom", labels: { boxWidth: 14, boxHeight: 2 } },
            tooltip: { ...tooltip, callbacks: { label: (c) => ` ${c.dataset.label}: ${format(Number(c.parsed.y))}` } },
          },
        },
      }}
    />
  );
}

export function Donut({
  names,
  values,
  colors,
  format,
  onSelect,
}: {
  names: string[];
  values: number[];
  colors: string[];
  format: (v: number) => string;
  onSelect: (index: number) => void;
}) {
  return (
    <Canvas
      label="Item sales by category"
      config={{
        type: "doughnut",
        data: { labels: names, datasets: [{ data: values, backgroundColor: colors, borderColor: "#fff", borderWidth: 2, hoverOffset: 8 }] },
        options: {
          cutout: "72%",
          layout: { padding: 6 },
          animation: { duration: 900, easing: "easeOutQuart" },
          onClick: (_, hit) => hit[0] && onSelect(hit[0].index),
          plugins: {
            legend: { display: false },
            tooltip: { ...tooltip, callbacks: { label: (c) => ` ${format(Number(c.parsed))}` } },
          },
        },
      } as ChartConfiguration<"doughnut"> as ChartConfiguration}
    />
  );
}

export function Bars({ labels, values, unit, label }: { labels: string[]; values: number[]; unit: string; label: string }) {
  return (
    <Canvas
      label={label}
      config={{
        type: "bar",
        data: { labels, datasets: [{ data: values, backgroundColor: brand.green, hoverBackgroundColor: "#0B6E47", borderRadius: 4, maxBarThickness: 18 }] },
        options: {
          indexAxis: "y",
          animation: { duration: 900, easing: "easeOutQuart", delay: (c) => (c.type === "data" ? c.dataIndex * 45 : 0) },
          scales: {
            x: { beginAtZero: true, grid: { color: brand.grid }, border: { display: false }, ticks: { precision: 0 } },
            y: {
              grid: { display: false },
              ticks: {
                autoSkip: false,
                callback(value) {
                  const text = this.getLabelForValue(Number(value));
                  const max = this.chart.width < 420 ? 16 : 28;
                  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
                },
              },
            },
          },
          plugins: { legend: { display: false }, tooltip: { ...tooltip, callbacks: { label: (c) => ` ${c.parsed.x} ${unit}` } } },
        },
      }}
    />
  );
}
