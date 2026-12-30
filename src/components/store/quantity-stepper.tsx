import { Minus, Plus } from "lucide-react";

const button = "grid size-11 place-items-center disabled:opacity-40";

export function QuantityStepper({
  value,
  max,
  label,
  onChange,
}: {
  value: number;
  max: number;
  /** What is being counted, for screen readers. */
  label: string;
  onChange: (value: number) => void;
}) {
  return (
    <div role="group" aria-label={`Quantity of ${label}`} className="inline-flex items-center rounded-lg border bg-card">
      <button type="button" className={button} disabled={value <= 1} onClick={() => onChange(value - 1)} aria-label="One less">
        <Minus className="size-4" aria-hidden />
      </button>
      <span aria-live="polite" className="w-8 text-center font-medium tabular-nums">{value}</span>
      <button type="button" className={button} disabled={value >= max} onClick={() => onChange(value + 1)} aria-label="One more">
        <Plus className="size-4" aria-hidden />
      </button>
    </div>
  );
}
