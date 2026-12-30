// Original scenes for the three strain types: night, day and both.
import { Leaf } from "@/components/art/leaf";

export const strainInfo = {
  indica: { name: "Indica", note: "Short, broad-leaf lineage", from: "#2B1B52", to: "#6D4BA6" },
  sativa: { name: "Sativa", note: "Tall, narrow-leaf lineage", from: "#9A4A12", to: "#E8A33D" },
  hybrid: { name: "Hybrid", note: "Bred from both lineages", from: "#173F32", to: "#5B8C4A" },
} as const;

export type StrainKey = keyof typeof strainInfo;

export function StrainArt({ strain, className }: { strain: StrainKey; className?: string }) {
  return (
    <div aria-hidden className={className}>
      <svg viewBox="0 0 200 140" preserveAspectRatio="xMaxYMid slice" className="absolute inset-0 size-full">
        {strain !== "sativa" && (
          <>
            <path d="M150 22a26 26 0 1024 36 22 22 0 01-24-36z" fill="#F6E7B4" opacity="0.9" />
            {[[96, 24], [118, 50], [182, 96], [130, 14], [186, 20]].map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="1.8" fill="#fff" opacity="0.8" />
            ))}
          </>
        )}
        {strain !== "indica" && (
          <g transform={strain === "hybrid" ? "translate(112 46)" : "translate(150 46)"}>
            <circle r="22" fill="#FFE08A" />
            {Array.from({ length: 12 }, (_, i) => (
              <path key={i} d="M0 -30v-10" stroke="#FFE08A" strokeWidth="3" strokeLinecap="round" transform={`rotate(${i * 30})`} />
            ))}
          </g>
        )}
        <path d="M0 140V118q50-22 100-4t100-12v38z" fill="#000" opacity="0.2" />
      </svg>
      <Leaf className="absolute -right-3 -bottom-4 h-4/5 rotate-[-12deg] text-white/20" />
    </div>
  );
}
