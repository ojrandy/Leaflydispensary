// An original seven-point leaf, built from numbers so every leaflet matches.

/** One serrated leaflet pointing up from 0,0. */
function leaflet(length: number, width: number, teeth = 8) {
  const side = (direction: 1 | -1) =>
    Array.from({ length: teeth }, (_, i) => {
      const at = (t: number) => Math.sin(Math.PI * t ** 0.8) * width * direction;
      const tip = (i + 1) / teeth;
      const notch = (i + 0.55) / teeth;
      return [
        [at(notch) * 0.82, -length * notch],
        [at(tip * 0.97), -length * tip],
      ];
    }).flat();
  const points = [[0, 0], ...side(1), [0, -length], ...side(-1).reverse()];
  return `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`;
}

const blades = [
  { angle: 0, length: 100, width: 15 },
  { angle: 38, length: 86, width: 13 },
  { angle: 74, length: 66, width: 10 },
  { angle: 112, length: 38, width: 7 },
].flatMap((b) => (b.angle ? [b, { ...b, angle: -b.angle }] : [b]));

const paths = blades.map((b) => ({ ...b, d: leaflet(b.length, b.width) }));

export function Leaf({ className }: { className?: string }) {
  return (
    <svg viewBox="-105 -108 210 150" aria-hidden className={className}>
      <path d="M0 0C1 14 4 26 10 38" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      {paths.map((p) => (
        <g key={p.angle} transform={`rotate(${p.angle})`}>
          <path d={p.d} fill="currentColor" />
          <path d={`M0 0L0 ${-p.length * 0.85}`} stroke="black" strokeOpacity="0.18" strokeWidth="1.2" />
        </g>
      ))}
    </svg>
  );
}
