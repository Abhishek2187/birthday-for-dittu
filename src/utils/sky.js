const toRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

// Blends between colour stops. Each stop is [topHex, bottomHex]; progress runs from 0 to 1.
// Returns [topCss, bottomCss] as rgb() strings.
export function skyAt(progress, stops) {
  const p = Math.min(1, Math.max(0, progress)) * (stops.length - 1);
  const i = Math.min(Math.floor(p), stops.length - 2);
  const t = p - i;

  return stops[i].map((from, k) => {
    const a = toRgb(from);
    const b = toRgb(stops[i + 1][k]);
    const mixed = a.map((v, c) => Math.round(v + (b[c] - v) * t));
    return `rgb(${mixed.join(', ')})`;
  });
}
