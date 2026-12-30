// Draws the category illustrations into public/categories. Run: node scripts/make-category-art.mjs
import { mkdir, writeFile } from "node:fs/promises";

let seed = 7;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const n = (v) => +v.toFixed(1);

const stops = (list) =>
  list.map(([offset, color, opacity = 1]) => `<stop offset="${offset}" stop-color="${color}" stop-opacity="${opacity}"/>`).join("");
const linear = (id, list, to = [1, 0]) => `<linearGradient id="${id}" x1="0" y1="0" x2="${to[0]}" y2="${to[1]}">${stops(list)}</linearGradient>`;
const radial = (id, list, cx = 0.35, cy = 0.3) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="0.8">${stops(list)}</radialGradient>`;
const shadow = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${n(rx / 6)}" fill="url(#shadow)"/>`;
const svg = (defs, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><defs>${radial("shadow", [[0, "#2A1638", 0.35], [1, "#2A1638", 0]], 0.5, 0.5)}${defs}</defs>${body}</svg>\n`;

/** A serrated leaf pointing up from 0,0. */
function blade(length, width, fill, angle, x, y) {
  const side = (d) =>
    Array.from({ length: 6 }, (_, i) => {
      const at = (t) => Math.sin(Math.PI * t ** 0.8) * width * d;
      return [
        [at((i + 0.55) / 6) * 0.8, (-length * (i + 0.55)) / 6],
        [at(((i + 1) / 6) * 0.97), (-length * (i + 1)) / 6],
      ];
    }).flat();
  const points = [[0, 0], ...side(1), [0, -length], ...side(-1).reverse()];
  return `<g transform="translate(${x} ${y}) rotate(${angle})"><path d="M${points.map(([a, b]) => `${n(a)} ${n(b)}`).join("L")}Z" fill="${fill}"/><path d="M0 0V${n(-length * 0.85)}" stroke="#A9D18E" stroke-width="0.7" opacity="0.6"/></g>`;
}

function flower() {
  const defs =
    linear("leaf", [[0, "#6FA44C"], [1, "#2F5D2A"]]) +
    radial("light", [[0, "#C3DE85"], [0.55, "#6E9E44"], [1, "#35602B"]]) +
    radial("dark", [[0, "#94BC5C"], [0.6, "#4C7D34"], [1, "#274A22"]]);
  // Calyxes, back to front, following the shape of a cola.
  const rows = [[18, 1], [30, 2], [42, 3], [55, 4], [68, 4], [81, 4], [93, 3], [103, 2]];
  let calyxes = "";
  for (const [y, count] of rows) {
    for (let i = 0; i < count; i++) {
      const x = n(64 + (i - (count - 1) / 2) * 15 + random() * 6 - 3);
      const cy = n(y + random() * 6 - 3);
      const tilt = n((x - 64) * 1.1 + random() * 20 - 10);
      const s = n(0.9 + random() * 0.35);
      calyxes += `<g transform="translate(${x} ${cy}) rotate(${tilt}) scale(${s})"><path d="M0-15C7-9 12-3 11 4 10 11 5 13 0 13S-10 11-11 4C-12-3-7-9 0-15Z" fill="url(#${random() > 0.5 ? "light" : "dark"})" stroke="#23401E" stroke-width="0.8"/></g>`;
    }
  }
  let hairs = "";
  for (let i = 0; i < 26; i++) {
    const y = 20 + random() * 82;
    const half = 8 + Math.sin((Math.PI * (y - 8)) / 110) * 22;
    const x = 64 + (random() * 2 - 1) * half;
    hairs += `<path d="M${n(x)} ${n(y)}q${n(random() * 10 - 5)} ${n(-4 - random() * 4)} ${n(random() * 12 - 6)} ${n(-3 - random() * 4)}" fill="none" stroke="${random() > 0.4 ? "#E8852D" : "#F5B04A"}" stroke-width="1.6" stroke-linecap="round"/>`;
  }
  let frost = "";
  for (let i = 0; i < 90; i++) {
    const y = 14 + random() * 92;
    const half = 6 + Math.sin((Math.PI * (y - 6)) / 112) * 25;
    frost += `<circle cx="${n(64 + (random() * 2 - 1) * half)}" cy="${n(y)}" r="${n(0.4 + random() * 0.7)}" fill="#FFFDF0" opacity="${n(0.5 + random() * 0.45)}"/>`;
  }
  const leaves =
    blade(46, 10, "url(#leaf)", -68, 56, 96) + blade(46, 10, "url(#leaf)", 68, 72, 96) +
    blade(36, 8, "url(#leaf)", -36, 50, 66) + blade(36, 8, "url(#leaf)", 36, 78, 66);
  return svg(defs, `${shadow(64, 120, 36)}<path d="M64 100q2 12-3 20" fill="none" stroke="#5C7A37" stroke-width="6" stroke-linecap="round"/>${leaves}${calyxes}${hairs}${frost}`);
}

function preRoll() {
  const defs =
    linear("paper", [[0, "#C9BCA2"], [0.3, "#FFFBF0"], [0.65, "#F2E9D6"], [1, "#B5A68A"]]) +
    linear("tip", [[0, "#8F5E24"], [0.35, "#E2A857"], [1, "#8A5520"]]);
  let grain = "";
  for (let i = 0; i < 80; i++) {
    const y = 26 + random() * 70;
    const half = 12 - ((y - 24) / 74) * 5;
    grain += `<circle cx="${n(64 + (random() * 2 - 1) * half * 0.85)}" cy="${n(y)}" r="${n(0.4 + random() * 0.8)}" fill="${random() > 0.5 ? "#8C9A5B" : "#A58E63"}" opacity="0.45"/>`;
  }
  const body =
    `<path d="M51 24C55 21 73 21 77 24L71 98H57Z" fill="url(#paper)" stroke="#8C7A58" stroke-width="1.3"/>${grain}` +
    `<path d="M57 34q9 20 6 62" fill="none" stroke="#A8987A" stroke-width="0.9" opacity="0.7"/>` +
    // Twisted end.
    `<path d="M51 24c2-7 8-7 9-12 1-3 0-6 2-8 3 3 6 5 5 9 3 4 9 3 10 11-6 3-20 3-26 0Z" fill="url(#paper)"/>` +
    `<path d="M58 22q2-8 6-14M66 23q1-7-2-13M72 22q-2-6-6-8" fill="none" stroke="#A8987A" stroke-width="0.9"/>` +
    // Filter.
    `<path d="M57 98h14l-1 24c-3 2-9 2-12 0Z" fill="url(#tip)"/>` +
    `<path d="M57 100h14M58 119h12" stroke="#F6D9A0" stroke-width="1.4"/>` +
    `<g fill="#7A4A1A" opacity="0.5">${Array.from({ length: 22 }, () => `<circle cx="${n(59 + random() * 10)}" cy="${n(103 + random() * 14)}" r="${n(0.4 + random() * 0.6)}"/>`).join("")}</g>`;
  return svg(defs, `${shadow(64, 118, 40)}<g transform="rotate(38 64 64)">${body}</g>`);
}

function vape() {
  const defs =
    linear("body", [[0, "#1F0D2A"], [0.3, "#7A4A93"], [0.55, "#48255B"], [1, "#1B0A25"]]) +
    linear("metal", [[0, "#6E6E78"], [0.3, "#F4F4F8"], [0.6, "#B4B4BE"], [1, "#55555F"]]) +
    linear("oil", [[0, "#B96A07"], [0.35, "#FFD25A"], [0.7, "#EFA11B"], [1, "#A65A04"]]);
  const body =
    `<path d="M57 8q7-3 14 0l2 15H55Z" fill="url(#body)"/><rect x="54" y="22" width="20" height="5" rx="1.5" fill="url(#metal)"/>` +
    `<rect x="53" y="27" width="22" height="30" rx="2" fill="#EAF3F6" opacity="0.85"/>` +
    `<path d="M54 34q5-3 10 0t10 0v22H54Z" fill="url(#oil)"/>` +
    `<rect x="62" y="27" width="4" height="29" fill="url(#metal)"/>` +
    `<circle cx="58" cy="44" r="1.4" fill="#FFF3C4"/><circle cx="70" cy="50" r="1" fill="#FFF3C4"/>` +
    `<rect x="55.5" y="29" width="3" height="25" rx="1.5" fill="#fff" opacity="0.7"/>` +
    `<rect x="53" y="27" width="22" height="30" rx="2" fill="none" stroke="#7D8A94" stroke-width="0.8"/>` +
    `<rect x="52" y="56" width="24" height="7" rx="1.5" fill="url(#metal)"/><path d="M52 59.5h24" stroke="#55555F" stroke-width="0.8"/>` +
    `<rect x="54" y="63" width="20" height="56" rx="6" fill="url(#body)"/>` +
    `<circle cx="64" cy="78" r="5" fill="url(#metal)"/><circle cx="64" cy="78" r="2.6" fill="#E8A33D"/>` +
    `<rect x="57" y="68" width="3" height="46" rx="1.5" fill="#fff" opacity="0.22"/>`;
  return svg(defs, `${shadow(64, 117, 40)}<g transform="rotate(34 64 64)">${body}</g>`);
}

function edibles() {
  const defs = [["berry", "#F59AB8", "#C2386A", "#7E1A45"], ["mango", "#FFE08A", "#F09A1E", "#B25F05"], ["lime", "#CDEB8B", "#69A83A", "#3A6B1F"]]
    .map(([id, a, b, c]) => radial(id, [[0, a], [0.55, b], [1, c]]))
    .join("");
  // A sugared gumdrop centred on 0,0.
  const gummy = (x, y, fill, scale, tilt) => {
    let sugar = "";
    for (let i = 0; i < 55; i++) {
      const a = random() * Math.PI * 2;
      const r = Math.sqrt(random());
      sugar += `<circle cx="${n(Math.cos(a) * r * 22)}" cy="${n(Math.sin(a) * r * 17 + 2)}" r="${n(0.4 + random() * 0.8)}" fill="#fff" opacity="${n(0.45 + random() * 0.5)}"/>`;
    }
    return `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${scale})"><path d="M-27 14C-27-10-17-24 0-24S27-10 27 14C27 21 14 24 0 24S-27 21-27 14Z" fill="url(#${fill})"/><ellipse cy="16" rx="22" ry="5" fill="#fff" opacity="0.14"/>${sugar}<path d="M-18-2C-16-12-10-17-2-18" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.75"/></g>`;
  };
  return svg(defs, `${shadow(64, 110, 54)}${gummy(64, 42, "berry", 1.12, 0)}${gummy(36, 84, "mango", 1.08, -8)}${gummy(91, 86, "lime", 1.05, 9)}`);
}

function concentrates() {
  const defs =
    linear("lid", [[0, "#1F0D2A"], [0.3, "#7A4A93"], [0.6, "#4A2760"], [1, "#1B0A25"]]) +
    linear("glass", [[0, "#B9CDD6", 0.75], [0.25, "#FFFFFF", 0.55], [0.75, "#E3EEF2", 0.45], [1, "#9FB6C1", 0.8]]) +
    radial("resin", [[0, "#FFE9A3"], [0.5, "#F0A81F"], [1, "#9A5204"]], 0.4, 0.25);
  const jar = `M22 56h84v42c0 12-9 20-20 20H42c-11 0-20-8-20-20Z`;
  const body =
    `${shadow(64, 119, 52)}<path d="${jar}" fill="url(#glass)"/>` +
    `<path d="M28 82c6-9 14-2 20-10s14-6 19 0 14-4 20 1 11 4 13 8v16c0 9-7 14-15 14H43c-8 0-15-5-15-14Z" fill="url(#resin)"/>` +
    `<path d="M38 86q8-8 16-3M64 78q9-4 14 3M52 98q12 6 24-2" fill="none" stroke="#FFF0B8" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>` +
    `<circle cx="84" cy="92" r="2.4" fill="#FFF6D0"/><circle cx="46" cy="102" r="1.6" fill="#FFF6D0"/>` +
    `<path d="${jar}" fill="none" stroke="#6F8794" stroke-width="1.4"/>` +
    `<path d="M29 63v36q0 9 7 13" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>` +
    `<rect x="24" y="49" width="80" height="8" rx="2" fill="#D7E4E9" stroke="#6F8794" stroke-width="1"/>` +
    `<rect x="18" y="22" width="92" height="29" rx="7" fill="url(#lid)"/>` +
    `<path d="${Array.from({ length: 16 }, (_, i) => `M${26 + i * 5} 30v17`).join("")}" stroke="#fff" stroke-width="1.2" opacity="0.14"/>` +
    `<rect x="24" y="25" width="80" height="3" rx="1.5" fill="#fff" opacity="0.28"/>`;
  return svg(defs, body);
}

await mkdir("public/categories", { recursive: true });
for (const [name, draw] of Object.entries({ flower, "pre-rolls": preRoll, vapes: vape, edibles, concentrates })) {
  await writeFile(`public/categories/${name}.svg`, draw());
}
